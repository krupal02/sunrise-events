import { Link } from "react-router-dom";
import { Motion } from "@/components/ui/motion";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-secondary to-white px-4">
      <Motion
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-8xl font-bold gradient-text mb-4">404</h1>
        <p className="text-xl text-muted-foreground mb-2">Page Not Found</p>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
          Let's get you back on track.
        </p>
        <Button asChild className="bg-accent text-white hover:bg-accent-hover rounded-full px-6 gap-2">
          <Link to="/">
            <Home className="h-4 w-4" /> Return Home
          </Link>
        </Button>
      </Motion>
    </div>
  );
};

export default NotFound;
