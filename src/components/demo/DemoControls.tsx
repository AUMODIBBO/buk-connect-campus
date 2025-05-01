
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { School } from "lucide-react";
import { useNavigate } from 'react-router-dom';

const DemoControls = () => {
  const navigate = useNavigate();
  
  return (
    <Card className="fixed bottom-4 right-4 z-50 shadow-lg border-buk-blue">
      <CardContent className="p-3 flex items-center gap-3">
        <Button 
          onClick={() => navigate('/demo')}
          className="bg-buk-blue hover:bg-buk-blue/90 flex items-center gap-2"
          size="sm"
        >
          <School className="h-4 w-4" />
          <span>Demo Mode</span>
        </Button>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => navigate('/')}
        >
          Exit
        </Button>
      </CardContent>
    </Card>
  );
};

export default DemoControls;
