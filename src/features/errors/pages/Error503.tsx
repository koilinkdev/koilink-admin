import { Wrench } from "lucide-react";

export function Error503() {
  return (
    <div className="h-screen w-full bg-background flex items-center justify-center p-8 overflow-hidden">
      <div className="flex flex-col items-center text-center max-w-md">
        <Wrench className="w-12 h-12 text-muted-foreground mb-6" />
        
        <h1 className="mb-4 text-[96px] font-bold leading-none">
          503
        </h1>
        
        <h2 className="text-2xl font-bold mb-3">
          Under Maintenance
        </h2>
        
        <p className="text-sm text-muted-foreground mb-8">
          We're performing scheduled maintenance. We'll be back shortly.
        </p>
        
        {/* Animated Progress Bar */}
        <div className="w-80 mb-3">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-emerald-500 animate-[progress_2s_ease-in-out_infinite]"
              style={{
                width: '40%',
                animation: 'progress 2s ease-in-out infinite',
              }}
            />
          </div>
        </div>
        
        <p className="text-xs text-muted-foreground mb-6">
          Estimated downtime: 2 hours
        </p>
        
        <button
          onClick={() => window.open('https://status.example.com', '_blank')}
          className="px-4 py-2 border border-border rounded-md text-sm font-medium hover:bg-accent transition-colors"
        >
          Check Status Page
        </button>
      </div>
      
      <style>{`
        @keyframes progress {
          0% {
            transform: translateX(-100%);
          }
          50% {
            transform: translateX(250%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
      `}</style>
    </div>
  );
}
