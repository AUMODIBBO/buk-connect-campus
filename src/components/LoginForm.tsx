
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { UserRole } from "@/types";
import { useAuth } from "@/contexts/AuthContext";
import { AlertCircle, LogIn } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const LoginForm = () => {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("student");
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const [showCredentials, setShowCredentials] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await login(id, password, role);
    if (success) {
      navigate("/dashboard");
    }
  };

  const getPlaceholder = () => {
    switch (role) {
      case "student":
        return "Enter student ID (e.g. BUK/CIT/19/1001)";
      case "teacher":
        return "Enter staff ID (e.g. BUK/STAFF/2015/101)";
      case "admin":
        return "Enter admin ID (e.g. BUK/CIT/2010/001)";
    }
  };

  const fillDemoCredentials = () => {
    switch (role) {
      case "student":
        setId("BUK/CIT/19/1001");
        break;
      case "teacher":
        setId("BUK/STAFF/2015/101");
        break;
      case "admin":
        setId("BUK/CIT/2010/001");
        break;
    }
    setPassword("12345");
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <div className="flex justify-center mb-2">
          <img 
            src="/lovable-uploads/eb017054-3fd0-4935-a712-f04fe7c21fc0.png" 
            alt="BUK Logo" 
            className="h-14 w-auto"
          />
        </div>
        <CardTitle className="text-2xl text-center text-buk-blue">BUK Companion App</CardTitle>
        <CardDescription className="text-center">
          Sign in to access your account
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {showCredentials && (
            <Alert className="bg-blue-50 border-buk-blue">
              <AlertCircle className="h-4 w-4 text-buk-blue" />
              <AlertDescription className="text-sm">
                <strong>Demo Access:</strong> Use password <code className="bg-gray-100 px-1 rounded">12345</code> with any of these IDs:
                <ul className="mt-1 list-disc list-inside">
                  <li>Student: <code className="bg-gray-100 px-1 rounded">BUK/CIT/19/1001</code></li>
                  <li>Teacher: <code className="bg-gray-100 px-1 rounded">BUK/STAFF/2015/101</code></li>
                  <li>Admin: <code className="bg-gray-100 px-1 rounded">BUK/CIT/2010/001</code></li>
                </ul>
              </AlertDescription>
            </Alert>
          )}
          
          <div className="space-y-2">
            <RadioGroup
              defaultValue="student"
              value={role}
              onValueChange={(value) => setRole(value as UserRole)}
              className="flex flex-wrap justify-center gap-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="student" id="student" />
                <Label htmlFor="student">Student</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="teacher" id="teacher" />
                <Label htmlFor="teacher">Teacher</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="admin" id="admin" />
                <Label htmlFor="admin">Admin</Label>
              </div>
            </RadioGroup>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="id">{role === "student" ? "Student ID" : "Staff ID"}</Label>
            <Input 
              id="id" 
              placeholder={getPlaceholder()} 
              value={id}
              onChange={(e) => setId(e.target.value)}
              required 
            />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <a href="#" className="text-sm text-buk-blue hover:underline">
                Forgot password?
              </a>
            </div>
            <Input 
              id="password" 
              type="password" 
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          
          <div className="flex justify-center">
            <Button 
              type="button" 
              variant="link" 
              size="sm"
              onClick={() => setShowCredentials(!showCredentials)}
              className="text-buk-blue"
            >
              {showCredentials ? "Hide demo credentials" : "Show demo credentials"}
            </Button>
          </div>
          
          {showCredentials && (
            <Button
              type="button"
              variant="outline"
              className="w-full border-buk-blue text-buk-blue hover:bg-buk-blue/10"
              onClick={fillDemoCredentials}
            >
              Fill demo credentials
            </Button>
          )}
        </CardContent>
        <CardFooter>
          <Button 
            className="w-full gap-2 bg-buk-blue hover:bg-buk-blue/90" 
            type="submit" 
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="buk-loader w-4 h-4"></span>
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" />
                <span>Sign In</span>
              </>
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default LoginForm;
