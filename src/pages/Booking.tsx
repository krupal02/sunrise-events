
import { useState, useMemo } from "react";
import { DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Motion, Presence } from "@/components/ui/motion";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { addDays, format } from "date-fns";
import { Check, ArrowLeft, ArrowRight, PartyPopper } from "lucide-react";
import { api } from "@/lib/api";

const eventTypes = [
  { value: "wedding", label: "Wedding", description: "Complete wedding planning & coordination" },
  { value: "reception", label: "Reception", description: "Elegant reception setup & management" },
  { value: "corporate", label: "Corporate Event", description: "Professional conferences & galas" },
  { value: "birthday", label: "Birthday Party", description: "Themed celebrations for all ages" },
  { value: "cultural", label: "Cultural Celebration", description: "Authentic traditional events" },
  { value: "other", label: "Other", description: "Custom event planning services" },
];

const venueOptions = [
  { value: "indoor", label: "Indoor" },
  { value: "outdoor", label: "Outdoor" },
  { value: "both", label: "Both" },
];

const referralSources = [
  "Google Search",
  "Instagram",
  "Facebook",
  "Friend Referral",
  "Wedding Magazine",
  "Other",
];

const steps = [
  { label: "Event Type", number: 1 },
  { label: "Date & Venue", number: 2 },
  { label: "Your Details", number: 3 },
];

const BookingPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Step 1
  const [eventType, setEventType] = useState<string>("");

  // Step 2
  const [date, setDate] = useState<DateRange | undefined>();
  const [guestCount, setGuestCount] = useState<string>("");
  const [venuePreference, setVenuePreference] = useState<string>("");
  const [specialRequirements, setSpecialRequirements] = useState("");

  // Step 3
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    referral: "",
  });

  const selectedEventLabel = useMemo(
    () => eventTypes.find((e) => e.value === eventType)?.label || "",
    [eventType]
  );

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        if (!eventType) {
          toast.error("Please select an event type");
          return false;
        }
        return true;
      case 2:
        if (!date?.from || !date?.to) {
          toast.error("Please select both start and end dates");
          return false;
        }
        if (!guestCount || parseInt(guestCount) < 1) {
          toast.error("Please enter expected guest count");
          return false;
        }
        if (!venuePreference) {
          toast.error("Please select a venue preference");
          return false;
        }
        return true;
      case 3:
        if (!formData.name.trim()) {
          toast.error("Please enter your name");
          return false;
        }
        if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          toast.error("Please enter a valid email address");
          return false;
        }
        if (!formData.phone.trim() || formData.phone.trim().length < 10) {
          toast.error("Please enter a valid phone number");
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const goNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((s) => Math.min(s + 1, 3));
    }
  };

  const goBack = () => setCurrentStep((s) => Math.max(s - 1, 1));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    const bookingData = {
      eventType: selectedEventLabel,
      dateFrom: date?.from?.toISOString() || "",
      dateTo: date?.to?.toISOString() || "",
      guestCount: parseInt(guestCount),
      venuePreference,
      specialRequirements,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      referralSource: formData.referral,
    };

    await api.submitBooking(bookingData);
    setSubmitted(true);
    toast.success("Booking request submitted successfully! 🎉");
  };

  // Generate confetti pieces for the success animation
  const confettiPieces = useMemo(() => {
    return Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`,
      color: ['#FF69B4', '#FFB6C1', '#FF1493', '#FFD700', '#FF6B6B', '#A855F7'][Math.floor(Math.random() * 6)],
      size: Math.random() * 8 + 6,
    }));
  }, []);

  if (submitted) {
    return (
      <main className="min-h-screen pt-24 pb-16 px-4 md:px-8">
        <div className="max-w-2xl mx-auto text-center relative overflow-hidden">
          {/* Confetti */}
          {confettiPieces.map((piece) => (
            <div
              key={piece.id}
              className="confetti-piece"
              style={{
                left: piece.left,
                animationDelay: piece.delay,
                backgroundColor: piece.color,
                width: piece.size,
                height: piece.size,
              }}
            />
          ))}

          <Motion
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="relative z-10 py-20"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/10 text-accent mb-6 animate-pulse-glow">
              <PartyPopper className="h-10 w-10" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Booking Confirmed!</h1>
            <p className="text-muted-foreground text-lg mb-2">
              Thank you, <span className="font-semibold text-foreground">{formData.name}</span>!
            </p>
            <p className="text-muted-foreground mb-8">
              We've received your booking request for a <span className="font-semibold text-accent">{selectedEventLabel}</span>.<br />
              Our team will contact you within 24 hours to discuss the details.
            </p>
            <Button
              onClick={() => {
                setSubmitted(false);
                setCurrentStep(1);
                setEventType("");
                setDate(undefined);
                setGuestCount("");
                setVenuePreference("");
                setSpecialRequirements("");
                setFormData({ name: "", email: "", phone: "", referral: "" });
              }}
              className="bg-accent text-white hover:bg-accent-hover rounded-full px-8"
            >
              Book Another Event
            </Button>
          </Motion>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 md:px-8">
      <Motion
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-8">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">Start Planning</p>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Get a Quote</h1>
          <p className="text-muted-foreground">Complete the form below and we'll get back to you within 24 hours</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                    currentStep > step.number
                      ? "bg-accent text-white"
                      : currentStep === step.number
                      ? "bg-accent text-white shadow-md animate-pulse-glow"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {currentStep > step.number ? <Check className="h-5 w-5" /> : step.number}
                </div>
                <span className={`text-xs mt-1.5 hidden sm:block ${
                  currentStep >= step.number ? "text-accent font-semibold" : "text-muted-foreground"
                }`}>
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-16 sm:w-24 h-0.5 mx-2 transition-all duration-300 ${
                    currentStep > step.number ? "bg-accent" : "bg-secondary"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <Presence mode="wait">
          {currentStep === 1 && (
            <Motion
              key="step1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-6 md:p-8 bg-white border-0 shadow-lg">
                <h2 className="text-xl font-bold mb-6">Select Event Type</h2>
                <RadioGroup
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  value={eventType}
                  onValueChange={setEventType}
                >
                  {eventTypes.map((type) => (
                    <div
                      key={type.value}
                      className={`flex items-center space-x-3 p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                        eventType === type.value
                          ? "border-accent bg-accent/5 shadow-sm"
                          : "border-border hover:border-accent/30 hover:bg-accent/5"
                      }`}
                    >
                      <RadioGroupItem value={type.value} id={type.value} />
                      <Label htmlFor={type.value} className="flex-1 cursor-pointer">
                        <div className="font-semibold">{type.label}</div>
                        <p className="text-sm text-muted-foreground">{type.description}</p>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </Card>
            </Motion>
          )}

          {currentStep === 2 && (
            <Motion
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6 bg-white border-0 shadow-lg">
                  <h2 className="text-xl font-bold mb-4">Select Dates</h2>
                  <Calendar
                    mode="range"
                    selected={date}
                    onSelect={setDate}
                    disabled={(d) =>
                      d < new Date() || d > addDays(new Date(), 365)
                    }
                    numberOfMonths={1}
                    className="rounded-md border pointer-events-auto"
                  />
                </Card>

                <Card className="p-6 bg-white border-0 shadow-lg">
                  <h2 className="text-xl font-bold mb-4">Venue Details</h2>
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Expected Guest Count</label>
                      <Input
                        type="number"
                        placeholder="e.g. 150"
                        min="1"
                        value={guestCount}
                        onChange={(e) => setGuestCount(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Venue Preference</label>
                      <RadioGroup
                        value={venuePreference}
                        onValueChange={setVenuePreference}
                        className="flex gap-3"
                      >
                        {venueOptions.map((opt) => (
                          <div
                            key={opt.value}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 cursor-pointer transition-all ${
                              venuePreference === opt.value
                                ? "border-accent bg-accent/5"
                                : "border-border hover:border-accent/30"
                            }`}
                          >
                            <RadioGroupItem value={opt.value} id={`venue-${opt.value}`} />
                            <Label htmlFor={`venue-${opt.value}`} className="cursor-pointer text-sm font-medium">
                              {opt.label}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1.5">Special Requirements</label>
                      <textarea
                        className="w-full h-24 rounded-md border border-input bg-background px-3 py-2 text-sm resize-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        placeholder="Any dietary requirements, accessibility needs, special themes..."
                        value={specialRequirements}
                        onChange={(e) => setSpecialRequirements(e.target.value)}
                      />
                    </div>
                  </div>
                </Card>
              </div>
            </Motion>
          )}

          {currentStep === 3 && (
            <Motion
              key="step3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6 bg-white border-0 shadow-lg">
                  <h2 className="text-xl font-bold mb-4">Your Details</h2>
                  <form onSubmit={handleSubmit} id="booking-form" className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Full Name</label>
                      <Input
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Email Address</label>
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Phone Number</label>
                      <Input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">How did you hear about us?</label>
                      <select
                        value={formData.referral}
                        onChange={(e) => setFormData({ ...formData, referral: e.target.value })}
                        className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <option value="">Select (optional)</option>
                        {referralSources.map((src) => (
                          <option key={src} value={src}>{src}</option>
                        ))}
                      </select>
                    </div>
                  </form>
                </Card>

                {/* Summary Card */}
                <Card className="p-6 bg-gradient-to-br from-accent/5 to-secondary border-0 shadow-lg">
                  <h2 className="text-xl font-bold mb-4">Booking Summary</h2>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-3 border-b border-border">
                      <span className="text-sm text-muted-foreground">Event Type</span>
                      <span className="font-semibold text-accent">{selectedEventLabel}</span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b border-border">
                      <span className="text-sm text-muted-foreground">Event Dates</span>
                      <span className="font-semibold text-sm text-right">
                        {date?.from ? format(date.from, "MMM d, yyyy") : "—"} <br />
                        <span className="text-muted-foreground font-normal">to</span>{" "}
                        {date?.to ? format(date.to, "MMM d, yyyy") : "—"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b border-border">
                      <span className="text-sm text-muted-foreground">Guest Count</span>
                      <span className="font-semibold">{guestCount || "—"}</span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b border-border">
                      <span className="text-sm text-muted-foreground">Venue</span>
                      <span className="font-semibold capitalize">{venuePreference || "—"}</span>
                    </div>
                    {specialRequirements && (
                      <div className="pb-3 border-b border-border">
                        <span className="text-sm text-muted-foreground block mb-1">Special Requirements</span>
                        <span className="text-sm">{specialRequirements}</span>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            </Motion>
          )}
        </Presence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={goBack}
            disabled={currentStep === 1}
            className="rounded-full px-6 gap-2"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>

          {currentStep < 3 ? (
            <Button
              onClick={goNext}
              className="bg-accent text-white hover:bg-accent-hover rounded-full px-6 gap-2"
            >
              Next <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              type="submit"
              form="booking-form"
              className="bg-accent text-white hover:bg-accent-hover rounded-full px-8 gap-2"
            >
              Submit Booking <Check className="h-4 w-4" />
            </Button>
          )}
        </div>
      </Motion>
    </main>
  );
};

export default BookingPage;
