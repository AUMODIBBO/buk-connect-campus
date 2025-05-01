
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PresentationMode from "@/components/demo/PresentationMode";

const Demo = () => {
  const navigate = useNavigate();
  
  // Add demo-specific styling
  useEffect(() => {
    document.body.classList.add('demo-mode');
    
    // Add demo styles to the document
    const style = document.createElement('style');
    style.id = 'demo-styles';
    style.innerHTML = `
      .demo-highlight {
        box-shadow: 0 0 0 4px rgba(0, 72, 153, 0.4);
        position: relative;
        z-index: 10;
      }
      
      .pulse-animation {
        animation: pulse-border 2s infinite;
      }
      
      @keyframes pulse-border {
        0% {
          box-shadow: 0 0 0 0 rgba(0, 72, 153, 0.7);
        }
        70% {
          box-shadow: 0 0 0 10px rgba(0, 72, 153, 0);
        }
        100% {
          box-shadow: 0 0 0 0 rgba(0, 72, 153, 0);
        }
      }
      
      @media print {
        .no-print {
          display: none !important;
        }
        
        .print-only {
          display: block !important;
        }
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.body.classList.remove('demo-mode');
      const demoStyles = document.getElementById('demo-styles');
      if (demoStyles) {
        demoStyles.remove();
      }
    };
  }, []);
  
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-buk-blue text-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img 
              src="/lovable-uploads/eb017054-3fd0-4935-a712-f04fe7c21fc0.png" 
              alt="BUK Logo" 
              className="h-10 w-auto bg-white p-1 rounded"
            />
            <span className="font-medium text-xl">BUK Companion App</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm">
              Demo Mode
            </span>
          </div>
        </div>
      </header>
      
      <main>
        <PresentationMode />
      </main>
      
      <footer className="bg-gray-100 border-t py-4 mt-10">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} Bayero University Kano. All rights reserved.
          <div className="mt-2 text-xs">
            Demo presentation mode for authorized personnel only.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Demo;
