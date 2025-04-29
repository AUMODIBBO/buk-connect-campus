
import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import LoginForm from "@/components/LoginForm";
import { Card, CardContent } from "@/components/ui/card";

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background to-muted">
      <header className="border-b bg-background">
        <div className="container flex h-16 items-center">
          <div className="flex items-center gap-2">
            <img 
              src="/lovable-uploads/eb017054-3fd0-4935-a712-f04fe7c21fc0.png" 
              alt="BUK Logo" 
              className="h-10 w-auto"
            />
            <span className="font-medium text-2xl text-buk-blue">BUK Companion App</span>
          </div>
        </div>
      </header>
      
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl grid gap-8 md:grid-cols-2">
          <Card className="overflow-hidden border-0 shadow-lg">
            <CardContent className="p-0">
              <div className="relative aspect-[4/3] md:aspect-auto md:h-full">
                <img 
                  src="https://i.imgur.com/SdPqNmy.jpg" 
                  alt="Bayero University Kano Campus" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end text-white p-6">
                  <h1 className="text-2xl font-bold mb-2">Bayero University Kano</h1>
                  <p className="text-white/90">Access your campus resources anytime, anywhere.</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="flex items-center">
            <LoginForm />
          </div>
        </div>
      </main>
      
      <footer className="border-t bg-background py-4 text-center text-sm text-muted-foreground">
        <div className="container">
          <p>© {new Date().getFullYear()} Bayero University Kano. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
