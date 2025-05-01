import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import LoginForm from "@/components/LoginForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { School } from "lucide-react";

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="border-b bg-buk-blue text-white">
        <div className="container flex h-16 items-center">
          <div className="flex items-center gap-2">
            <img 
              src="/lovable-uploads/eb017054-3fd0-4935-a712-f04fe7c21fc0.png" 
              alt="BUK Logo" 
              className="h-10 w-auto bg-white p-1 rounded"
            />
            <span className="font-medium text-2xl">Bayero University Kano</span>
          </div>
          <div className="ml-auto">
            <Button 
              onClick={() => navigate('/demo')}
              className="hidden md:flex bg-white text-buk-blue hover:bg-white/90 items-center gap-2"
              size="sm"
            >
              <School className="h-4 w-4" />
              <span>School Demo</span>
            </Button>
          </div>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <section className="relative bg-buk-blue text-white py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Bayero University Kano</h1>
              <p className="text-xl opacity-90 mb-8">Access your campus resources anytime, anywhere with the BUK Companion App.</p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-white text-buk-blue hover:bg-gray-100">
                  Explore Programs
                </Button>
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                  Campus Tour
                </Button>
              </div>
            </div>
            <div className="md:w-5/12">
              <Card className="overflow-hidden border-0 shadow-lg bg-white">
                <CardContent className="p-6">
                  <LoginForm />
                </CardContent>
              </Card>
            </div>
          </div>
          <div className="absolute inset-0 opacity-15 pattern-grid-lg"></div>
        </section>

        {/* Feature Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-8">
            <h2 className="text-3xl font-bold text-center mb-12 text-buk-blue">Why Choose BUK</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-buk-blue/10 rounded-full flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-buk-blue">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                    <path d="M2 12h20"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-buk-blue">Global Recognition</h3>
                <p className="text-gray-600">BUK is recognized globally for academic excellence and research contributions.</p>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-buk-blue/10 rounded-full flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-buk-blue">
                    <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z"></path>
                    <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z"></path>
                    <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z"></path>
                    <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z"></path>
                    <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-buk-blue">Diverse Programs</h3>
                <p className="text-gray-600">Explore a wide range of undergraduate and postgraduate programs.</p>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-buk-blue/10 rounded-full flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-buk-blue">
                    <path d="M12 14l9-5-9-5-9 5 9 5z"></path>
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 0 1 .665 6.479A11.952 11.952 0 0 1 12 20.055a11.952 11.952 0 0 1-6.824-2.998 12.078 12.078 0 0 1 .665-6.479L12 14z"></path>
                    <path d="M12 14l-6.16-3.422a12.083 12.083 0 0 0-.665 6.479A11.952 11.952 0 0 0 12 20.055a11.952 11.952 0 0 0 6.824-2.998 12.078 12.078 0 0 0-.665-6.479L12 14z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-buk-blue">Advanced Research</h3>
                <p className="text-gray-600">Leading research facilities and opportunities for innovation.</p>
              </div>
            </div>
          </div>
        </section>

        {/* News Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 md:px-8">
            <h2 className="text-3xl font-bold text-center mb-12 text-buk-blue">Latest News</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="overflow-hidden">
                <div className="h-40 bg-buk-blue/20 flex items-center justify-center">
                  <span className="text-buk-blue font-semibold">University News</span>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2">BUK Launches New Research Center</h3>
                  <p className="text-gray-600 text-sm mb-3">The university has opened a state-of-the-art research facility to advance studies in renewable energy.</p>
                  <Button variant="link" className="p-0 h-auto text-buk-blue">Read more</Button>
                </CardContent>
              </Card>
              
              <Card className="overflow-hidden">
                <div className="h-40 bg-buk-blue/20 flex items-center justify-center">
                  <span className="text-buk-blue font-semibold">Academic</span>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2">2025 Admission Process Begins</h3>
                  <p className="text-gray-600 text-sm mb-3">Applications are now open for the 2025 academic session across all faculties and departments.</p>
                  <Button variant="link" className="p-0 h-auto text-buk-blue">Read more</Button>
                </CardContent>
              </Card>
              
              <Card className="overflow-hidden">
                <div className="h-40 bg-buk-blue/20 flex items-center justify-center">
                  <span className="text-buk-blue font-semibold">Events</span>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2">Annual Convocation Ceremony</h3>
                  <p className="text-gray-600 text-sm mb-3">The 38th convocation ceremony will be held next month with distinguished guests from across the globe.</p>
                  <Button variant="link" className="p-0 h-auto text-buk-blue">Read more</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        
        {/* Demo Button (Mobile) */}
        <div className="fixed bottom-4 right-4 md:hidden z-30">
          <Button 
            onClick={() => navigate('/demo')}
            className="bg-buk-blue hover:bg-buk-blue/90 flex items-center gap-2 shadow-lg"
          >
            <School className="h-4 w-4" />
            <span>School Demo</span>
          </Button>
        </div>
      </main>
      
      <footer className="bg-buk-blue text-white py-12">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-lg mb-4">About BUK</h4>
              <ul className="space-y-2">
                <li><a href="#" className="opacity-80 hover:opacity-100">History</a></li>
                <li><a href="#" className="opacity-80 hover:opacity-100">Leadership</a></li>
                <li><a href="#" className="opacity-80 hover:opacity-100">Departments</a></li>
                <li><a href="#" className="opacity-80 hover:opacity-100">Campus Map</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Academics</h4>
              <ul className="space-y-2">
                <li><a href="#" className="opacity-80 hover:opacity-100">Undergraduate</a></li>
                <li><a href="#" className="opacity-80 hover:opacity-100">Postgraduate</a></li>
                <li><a href="#" className="opacity-80 hover:opacity-100">Research</a></li>
                <li><a href="#" className="opacity-80 hover:opacity-100">Libraries</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Campus Life</h4>
              <ul className="space-y-2">
                <li><a href="#" className="opacity-80 hover:opacity-100">Events</a></li>
                <li><a href="#" className="opacity-80 hover:opacity-100">Housing</a></li>
                <li><a href="#" className="opacity-80 hover:opacity-100">Athletics</a></li>
                <li><a href="#" className="opacity-80 hover:opacity-100">Student Organizations</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Contact</h4>
              <ul className="space-y-2">
                <li className="opacity-80">Kano, Nigeria</li>
                <li className="opacity-80">info@buk.edu.ng</li>
                <li className="opacity-80">+234 800 123 4567</li>
                <li className="flex space-x-4 mt-4">
                  <a href="#" className="opacity-80 hover:opacity-100">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                    </svg>
                  </a>
                  <a href="#" className="opacity-80 hover:opacity-100">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                    </svg>
                  </a>
                  <a href="#" className="opacity-80 hover:opacity-100">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 pt-8 text-center">
            <p>© {new Date().getFullYear()} Bayero University Kano. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
