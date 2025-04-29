
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { UserRole } from "@/types";
import { useAuth } from "@/contexts/AuthContext";
import { LogIn } from "lucide-react";

const LoginForm = () => {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("student");
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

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
