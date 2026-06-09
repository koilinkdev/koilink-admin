import { useNavigate } from "react-router";
import { FileX } from "lucide-react";

export function Error404() {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-full bg-background flex items-center justify-center p-8 overflow-hidden">
      <div className="flex flex-col items-center text-center max-w-md">
        <FileX className="w-12 h-12 text-muted-foreground mb-6" />
        
        <h1 className="mb-4 text-[96px] font-bold leading-none">
          404
        </h1>
        
        <h2 className="text-2xl font-bold mb-3">
          Page Not Found
        </h2>
        
        <p className="text-sm text-muted-foreground mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="h-10 px-4 py-2 border-2 border-border rounded-md text-sm font-medium hover:bg-accent transition-colors"
          >
            Go Back
          </button>
          <button
            onClick={() => navigate("/")}
            className="h-10 px-4 py-2 border-2 border-transparent bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
