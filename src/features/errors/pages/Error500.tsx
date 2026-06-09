import { useNavigate } from "react-router";

export function Error500() {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-full bg-background flex items-center justify-center p-8 overflow-hidden">
      <div className="flex flex-col items-center text-center max-w-md">
        <h1 className="mb-4 text-[96px] font-bold leading-none">
          500
        </h1>
        
        <h2 className="text-2xl font-bold mb-3">
          Oops! Something went wrong :')
        </h2>
        
        <p className="text-sm text-muted-foreground mb-8">
          We apologize for the inconvenience. Please try again later.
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
