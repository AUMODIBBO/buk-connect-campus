
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DemoScenario, UserRole } from '@/types';
import { useDemoScenarios } from '@/hooks/useDemoScenarios';
import { School, Users, UserCheck, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from "@/components/ui/use-toast";

const PresentationMode = () => {
  const { scenarios } = useDemoScenarios();
  const [currentScenario, setCurrentScenario] = useState<DemoScenario | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    if (scenarios.length > 0 && !currentScenario) {
      setCurrentScenario(scenarios[0]);
    }
  }, [scenarios, currentScenario]);

  useEffect(() => {
    if (currentScenario && currentScenario.steps.length > 0) {
      const currentStep = currentScenario.steps[currentStepIndex];
      highlightElement(currentStep.target);
      setProgress((currentStepIndex / (currentScenario.steps.length - 1)) * 100);
    }
  }, [currentScenario, currentStepIndex]);

  const highlightElement = (selector: string) => {
    try {
      // Remove any existing highlights
      document.querySelectorAll('.demo-highlight').forEach(el => {
        el.classList.remove('demo-highlight', 'pulse-animation');
      });

      // Add highlight to the target element
      const targetElement = document.querySelector(selector);
      if (targetElement) {
        targetElement.classList.add('demo-highlight', 'pulse-animation');
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } catch (error) {
      console.error('Error highlighting element:', error);
    }
  };

  const handleScenarioSelect = (scenarioId: string) => {
    const selected = scenarios.find(s => s.id === scenarioId) || null;
    setCurrentScenario(selected);
    setCurrentStepIndex(0);
    setProgress(0);
  };

  const handleNext = () => {
    if (currentScenario && currentStepIndex < currentScenario.steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const startDemo = async (role: UserRole) => {
    // Auto login with demo credentials
    let credentials = {
      id: '',
      password: '12345',
    };

    switch (role) {
      case 'student':
        credentials.id = 'BUK/CIT/19/1001';
        break;
      case 'teacher':
        credentials.id = 'BUK/STAFF/2015/101';
        break;
      case 'admin':
        credentials.id = 'BUK/ADMIN/001';
        break;
    }

    toast({
      title: "Demo Mode Activated",
      description: `Starting demonstration with ${role} account`
    });

    const success = await login(credentials.id, credentials.password, role);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="container py-8 px-4 mx-auto">
      <Card className="border-2 border-buk-blue shadow-lg">
        <CardHeader className="bg-gradient-to-r from-buk-blue to-blue-700 text-white">
          <CardTitle className="text-2xl md:text-3xl font-bold flex items-center gap-2">
            <School className="h-8 w-8" />
            BUK Companion App Demonstration
          </CardTitle>
          <CardDescription className="text-white/90 text-lg">
            Interactive Presentation for School Authorities
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <Tabs defaultValue="guided-tour" className="w-full">
            <TabsList className="grid grid-cols-2 mb-6">
              <TabsTrigger value="guided-tour">Guided Tour</TabsTrigger>
              <TabsTrigger value="quick-demo">Quick Login Demo</TabsTrigger>
            </TabsList>

            <TabsContent value="guided-tour" className="space-y-6">
              {currentScenario ? (
                <>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xl font-semibold text-buk-blue">
                        {currentScenario.name}
                      </h3>
                      <span className="bg-buk-blue/10 text-buk-blue px-3 py-1 rounded-full text-sm">
                        {currentStepIndex + 1} of {currentScenario.steps.length}
                      </span>
                    </div>
                    
                    <Progress value={progress} className="h-2" />
                    
                    {currentScenario.steps[currentStepIndex] && (
                      <Card className="border-l-4 border-l-buk-blue">
                        <CardContent className="pt-6">
                          <h4 className="font-medium text-lg mb-2">
                            {currentScenario.steps[currentStepIndex].title}
                          </h4>
                          <p className="text-gray-600">
                            {currentScenario.steps[currentStepIndex].description}
                          </p>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mt-6">
                    <Button 
                      variant="outline" 
                      onClick={handlePrevious}
                      disabled={currentStepIndex === 0}
                    >
                      Previous
                    </Button>
                    
                    <Button 
                      variant="outline"
                      onClick={() => navigate("/")}
                    >
                      Exit Tour
                    </Button>
                    
                    <Button 
                      onClick={handleNext}
                      disabled={currentStepIndex === currentScenario.steps.length - 1}
                      className="bg-buk-blue hover:bg-buk-blue/90"
                    >
                      Next
                    </Button>
                  </div>
                </>
              ) : (
                <div className="text-center py-6">
                  <p>Select a scenario to begin the guided tour</p>
                </div>
              )}
              
              <div className="grid md:grid-cols-3 gap-4 mt-6">
                {scenarios.map(scenario => (
                  <Card 
                    key={scenario.id} 
                    className={`cursor-pointer hover:border-buk-blue transition-all ${
                      currentScenario?.id === scenario.id ? 'border-buk-blue bg-blue-50' : ''
                    }`}
                    onClick={() => handleScenarioSelect(scenario.id)}
                  >
                    <CardContent className="pt-6">
                      <h3 className="font-medium mb-2">{scenario.name}</h3>
                      <p className="text-sm text-gray-600">{scenario.description}</p>
                      <div className="mt-3 flex justify-end">
                        <Button 
                          variant="ghost" 
                          size="sm"
                        >
                          Select
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="quick-demo">
              <div className="text-center py-6">
                <h3 className="text-xl font-medium mb-6">Quick Login Demo</h3>
                <p className="text-gray-600 mb-8">
                  Select one of the user profiles below for a quick demonstration of the portal's features and functionality.
                </p>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="hover:shadow-md transition-all">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-center gap-2">
                        <Users className="h-5 w-5 text-buk-blue" />
                        Student Demo
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 text-center mb-4">
                        Experience the portal from a student's perspective
                      </p>
                      <ul className="text-sm text-gray-700 space-y-2 text-left mb-4">
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Course registration
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          View exam results
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Make fee payments
                        </li>
                      </ul>
                    </CardContent>
                    <CardFooter>
                      <Button 
                        onClick={() => startDemo('student')}
                        className="w-full bg-buk-blue hover:bg-buk-blue/90"
                      >
                        Start Student Demo
                      </Button>
                    </CardFooter>
                  </Card>
                  
                  <Card className="hover:shadow-md transition-all">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-center gap-2">
                        <UserCheck className="h-5 w-5 text-buk-blue" />
                        Teacher Demo
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 text-center mb-4">
                        See how teachers manage courses and assessments
                      </p>
                      <ul className="text-sm text-gray-700 space-y-2 text-left mb-4">
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Grade management
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Course materials
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Attendance tracking
                        </li>
                      </ul>
                    </CardContent>
                    <CardFooter>
                      <Button 
                        onClick={() => startDemo('teacher')}
                        className="w-full bg-buk-blue hover:bg-buk-blue/90"
                      >
                        Start Teacher Demo
                      </Button>
                    </CardFooter>
                  </Card>
                  
                  <Card className="hover:shadow-md transition-all">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-center gap-2">
                        <School className="h-5 w-5 text-buk-blue" />
                        Admin Demo
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 text-center mb-4">
                        Explore administrative features and controls
                      </p>
                      <ul className="text-sm text-gray-700 space-y-2 text-left mb-4">
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          User management
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          System settings
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Analytics dashboard
                        </li>
                      </ul>
                    </CardContent>
                    <CardFooter>
                      <Button 
                        onClick={() => startDemo('admin')}
                        className="w-full bg-buk-blue hover:bg-buk-blue/90"
                      >
                        Start Admin Demo
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex justify-between border-t pt-6">
          <Button variant="outline" onClick={() => navigate("/")}>
            Back to Home
          </Button>
          <Button onClick={() => window.print()} className="bg-buk-blue hover:bg-buk-blue/90">
            Print Presentation
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default PresentationMode;
