
import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import StudentDashboard from "@/components/StudentDashboard";
import TeacherDashboard from "@/components/TeacherDashboard";
import AdminDashboard from "@/components/AdminDashboard";
import Navbar from "@/components/Navbar";
import { Sidebar } from "@/components/Sidebar";
import { Student, Teacher, Admin } from "@/types";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [user, navigate]);

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <span className="buk-loader"></span>
      </div>
    );
  }

  // Render different dashboards based on user role
  const renderDashboard = () => {
    switch (user.role) {
      case "student":
        return <StudentDashboard student={user as Student} />;
      case "teacher":
        return <TeacherDashboard teacher={user as Teacher} />;
      case "admin":
        return <AdminDashboard admin={user as Admin} />;
      default:
        return <div>Unknown user role</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <div className="hidden lg:block">
          <Sidebar />
        </div>
        <div className="w-full lg:pl-64">
          <main className="container py-6">
            {renderDashboard()}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
