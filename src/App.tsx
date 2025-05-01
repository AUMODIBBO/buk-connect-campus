
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import Demo from "./pages/Demo";
import DemoControls from "./components/demo/DemoControls";
import { useState, useEffect } from "react";

const queryClient = new QueryClient();

const App = () => {
  const [isDemoVisible, setIsDemoVisible] = useState(false);

  // Show demo controls when holding Ctrl+D for 2 seconds
  useEffect(() => {
    let timer: NodeJS.Timeout;
    let keysPressed = { ctrl: false, d: false };
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Control') keysPressed.ctrl = true;
      if (e.key === 'd' && keysPressed.ctrl) {
        e.preventDefault();
        keysPressed.d = true;
        
        timer = setTimeout(() => {
          if (keysPressed.ctrl && keysPressed.d) {
            setIsDemoVisible(prev => !prev);
          }
        }, 2000);
      }
    };
    
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'Control') keysPressed.ctrl = false;
      if (e.key === 'd') keysPressed.d = false;
      clearTimeout(timer);
    };
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      clearTimeout(timer);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/demo" element={<Demo />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            {isDemoVisible && <DemoControls />}
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
