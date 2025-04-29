
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Student, Course, CourseResult, Payment, TimeTableEntry } from "@/types";
import { mockTimetable, mockNotifications } from "@/utils/mockData";
import { CalendarCheck, Book, CreditCard, BookOpen, AlertTriangle, FileText, Download } from "lucide-react";

interface StudentDashboardProps {
  student: Student;
}

const StudentDashboard = ({ student }: StudentDashboardProps) => {
  const totalUnits = student.registeredCourses.reduce((sum, course) => sum + course.units, 0);
  const totalGradePoints = student.results.reduce((sum, result) => {
    const gradePoints: { [key: string]: number } = { 'A': 5, 'B': 4, 'C': 3, 'D': 2, 'E': 1, 'F': 0 };
    return sum + (gradePoints[result.grade] || 0) * result.units;
  }, 0);
  const totalResultUnits = student.results.reduce((sum, result) => sum + result.units, 0);
  const gpa = totalResultUnits > 0 ? totalGradePoints / totalResultUnits : 0;

  const upcomingExams = [
    { course: "CSC401", date: "2023-12-10", time: "09:00 - 11:00", venue: "Theater 1" },
    { course: "CSC403", date: "2023-12-12", time: "14:00 - 16:00", venue: "LT2" },
    { course: "CSC405", date: "2023-12-15", time: "10:00 - 12:00", venue: "Lab 3" },
  ];

  const pendingPayments = student.payments.filter(payment => payment.status === "pending");

  const nextClass = mockTimetable[0];
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todayClasses = mockTimetable.filter(entry => entry.day === today);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row gap-6">
        <Card className="w-full md:w-2/3">
          <CardHeader className="flex flex-row items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={student.avatar} alt={student.name} />
              <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle>{student.name}</CardTitle>
              <CardDescription className="flex flex-col gap-1">
                <span>{student.studentId}</span>
                <span>{student.department} | {student.level} Level</span>
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-muted-foreground">Semester</span>
                <span className="text-lg font-semibold">First</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-muted-foreground">Session</span>
                <span className="text-lg font-semibold">2023/2024</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-muted-foreground">Credits</span>
                <span className="text-lg font-semibold">{totalUnits}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-muted-foreground">CGPA</span>
                <span className="text-lg font-semibold">{gpa.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="w-full md:w-1/3">
          <CardHeader>
            <CardTitle className="text-lg">Today's Schedule</CardTitle>
            <CardDescription>
              {today}, {new Date().toLocaleDateString()}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {todayClasses.length > 0 ? (
              todayClasses.slice(0, 2).map((entry, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="rounded-full bg-primary/10 p-2">
                    <CalendarCheck className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{entry.course}</p>
                    <p className="text-sm text-muted-foreground">{entry.time} | {entry.venue}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-6 text-muted-foreground">
                No classes scheduled for today
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">View Full Timetable</Button>
          </CardFooter>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="courses">My Courses</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Upcoming Exams</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingExams.map((exam, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="rounded-full bg-red-50 p-2">
                      <Book className="h-4 w-4 text-red-500" />
                    </div>
                    <div>
                      <p className="font-medium">{exam.course}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(exam.date).toLocaleDateString()} | {exam.time}
                      </p>
                      <p className="text-sm text-muted-foreground">{exam.venue}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">View All Exams</Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Financial Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Total Fee</span>
                    <span>₦75,000.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Amount Paid</span>
                    <span>₦70,000.00</span>
                  </div>
                  <div className="flex justify-between text-sm font-medium">
                    <span>Outstanding</span>
                    <span>₦5,000.00</span>
                  </div>
                  <Progress value={93} className="h-2" />
                </div>
                
                <div className="pt-4">
                  <h4 className="text-sm font-medium mb-3">Pending Payments</h4>
                  {pendingPayments.length > 0 ? (
                    pendingPayments.map((payment) => (
                      <div key={payment.id} className="flex items-start gap-3">
                        <div className="rounded-full bg-amber-50 p-2">
                          <CreditCard className="h-4 w-4 text-amber-500" />
                        </div>
                        <div>
                          <p className="font-medium">{payment.type}</p>
                          <p className="text-sm text-muted-foreground">₦{payment.amount.toLocaleString()}</p>
                          <Badge variant="outline" className="mt-1 text-amber-500 bg-amber-50">
                            {payment.status}
                          </Badge>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-2 text-muted-foreground">
                      No pending payments
                    </div>
                  )}
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Make Payment</Button>
              </CardFooter>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="col-span-1 md:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg">Announcements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockNotifications.slice(0, 3).map((notification) => (
                  <div key={notification.id} className="flex items-start gap-3">
                    <div className="rounded-full bg-blue-50 p-2">
                      <AlertTriangle className="h-4 w-4 text-blue-500" />
                    </div>
                    <div>
                      <p className="font-medium">{notification.title}</p>
                      <p className="text-sm text-muted-foreground">{notification.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{notification.date}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">View All Announcements</Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <BookOpen className="mr-2 h-4 w-4" />
                  <span>Academic Calendar</span>
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="mr-2 h-4 w-4" />
                  <span>Student Handbook</span>
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="mr-2 h-4 w-4" />
                  <span>Download Resources</span>
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="courses" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Registered Courses</CardTitle>
              <CardDescription>
                First Semester, 2023/2024 Session
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <div className="grid grid-cols-12 bg-muted/50 p-4 text-sm font-medium">
                  <div className="col-span-3">Course Code</div>
                  <div className="col-span-6">Title</div>
                  <div className="col-span-1 text-center">Units</div>
                  <div className="col-span-2 text-center">Status</div>
                </div>
                <div className="divide-y">
                  {student.registeredCourses.map((course) => (
                    <div key={course.id} className="grid grid-cols-12 p-4 text-sm items-center">
                      <div className="col-span-3 font-medium">{course.code}</div>
                      <div className="col-span-6">{course.title}</div>
                      <div className="col-span-1 text-center">{course.units}</div>
                      <div className="col-span-2 flex justify-center">
                        <Badge variant="outline" className="bg-green-50 text-green-700">
                          Registered
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline">Course Registration Form</Button>
              <Button>Add/Drop Courses</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="results" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Academic Results</CardTitle>
              <CardDescription>
                First Semester, 2022/2023 Session
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <div className="grid grid-cols-12 bg-muted/50 p-4 text-sm font-medium">
                  <div className="col-span-2">Course Code</div>
                  <div className="col-span-5">Title</div>
                  <div className="col-span-1 text-center">Units</div>
                  <div className="col-span-2 text-center">Score</div>
                  <div className="col-span-2 text-center">Grade</div>
                </div>
                <div className="divide-y">
                  {student.results.map((result) => (
                    <div key={result.courseId} className="grid grid-cols-12 p-4 text-sm items-center">
                      <div className="col-span-2 font-medium">{result.courseCode}</div>
                      <div className="col-span-5">{result.courseTitle}</div>
                      <div className="col-span-1 text-center">{result.units}</div>
                      <div className="col-span-2 text-center">{result.score}</div>
                      <div className="col-span-2 text-center">
                        <Badge 
                          variant="outline" 
                          className={
                            result.grade === 'A' ? 'bg-green-50 text-green-700' :
                            result.grade === 'B' ? 'bg-blue-50 text-blue-700' :
                            result.grade === 'C' ? 'bg-amber-50 text-amber-700' :
                            result.grade === 'D' ? 'bg-orange-50 text-orange-700' :
                            result.grade === 'E' ? 'bg-red-50 text-red-700' :
                            'bg-gray-50 text-gray-700'
                          }
                        >
                          {result.grade}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 p-4 bg-muted/20 rounded-md">
                <div className="flex flex-wrap justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Total Units</p>
                    <p className="text-lg font-semibold">{totalResultUnits}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Total Grade Points</p>
                    <p className="text-lg font-semibold">{totalGradePoints}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">GPA (Current)</p>
                    <p className="text-lg font-semibold">{gpa.toFixed(2)}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">CGPA (Overall)</p>
                    <p className="text-lg font-semibold">{gpa.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button>Download Result</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="payments" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>
                2023/2024 Session
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <div className="grid grid-cols-12 bg-muted/50 p-4 text-sm font-medium">
                  <div className="col-span-3">Type</div>
                  <div className="col-span-2">Amount</div>
                  <div className="col-span-3">Reference</div>
                  <div className="col-span-2">Date</div>
                  <div className="col-span-2 text-center">Status</div>
                </div>
                <div className="divide-y">
                  {student.payments.map((payment) => (
                    <div key={payment.id} className="grid grid-cols-12 p-4 text-sm items-center">
                      <div className="col-span-3 font-medium">{payment.type}</div>
                      <div className="col-span-2">₦{payment.amount.toLocaleString()}</div>
                      <div className="col-span-3">{payment.reference}</div>
                      <div className="col-span-2">{payment.date}</div>
                      <div className="col-span-2 flex justify-center">
                        <Badge 
                          variant="outline" 
                          className={
                            payment.status === 'completed' ? 'bg-green-50 text-green-700' :
                            payment.status === 'pending' ? 'bg-amber-50 text-amber-700' :
                            'bg-red-50 text-red-700'
                          }
                        >
                          {payment.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Make New Payment</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StudentDashboard;
