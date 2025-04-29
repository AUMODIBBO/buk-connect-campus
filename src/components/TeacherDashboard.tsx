
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Teacher } from "@/types";
import { mockTimetable, mockNotifications } from "@/utils/mockData";
import { CalendarCheck, BookOpen, Clock, Upload, Users, AlertTriangle, FileText, Download } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface TeacherDashboardProps {
  teacher: Teacher;
}

const TeacherDashboard = ({ teacher }: TeacherDashboardProps) => {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todayClasses = mockTimetable.filter(entry => entry.day === today);

  // Mock data for teacher-specific content
  const recentSubmissions = [
    { id: "1", course: "CSC401", title: "Assignment 1", submitted: 45, total: 60, due: "2023-10-15" },
    { id: "2", course: "CSC401", title: "Mid-term Exam", submitted: 58, total: 60, due: "2023-10-30" },
    { id: "3", course: "CSC404", title: "Project Proposal", submitted: 25, total: 40, due: "2023-11-05" }
  ];

  const attendanceData = [
    { course: "CSC401", present: 52, total: 60, date: "2023-10-10" },
    { course: "CSC401", present: 48, total: 60, date: "2023-10-12" },
    { course: "CSC404", present: 35, total: 40, date: "2023-10-09" }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row gap-6">
        <Card className="w-full md:w-2/3">
          <CardHeader className="flex flex-row items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={teacher.avatar} alt={teacher.name} />
              <AvatarFallback>{teacher.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle>{teacher.name}</CardTitle>
              <CardDescription className="flex flex-col gap-1">
                <span>{teacher.staffId}</span>
                <span>{teacher.department}</span>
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
                <span className="text-sm font-medium text-muted-foreground">Courses</span>
                <span className="text-lg font-semibold">{teacher.assignedCourses.length}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-muted-foreground">Students</span>
                <span className="text-lg font-semibold">120</span>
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
          <TabsTrigger value="results">Results Upload</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Submissions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {recentSubmissions.map((submission) => (
                  <div key={submission.id} className="space-y-2">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-medium">{submission.course}: {submission.title}</p>
                        <p className="text-sm text-muted-foreground">Due: {submission.due}</p>
                      </div>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700">
                        {submission.submitted}/{submission.total}
                      </Badge>
                    </div>
                    <Progress value={(submission.submitted / submission.total) * 100} className="h-2" />
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">View All Submissions</Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Class Attendance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {attendanceData.map((attendance, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-medium">{attendance.course}</p>
                        <p className="text-sm text-muted-foreground">Date: {attendance.date}</p>
                      </div>
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        {attendance.present}/{attendance.total}
                      </Badge>
                    </div>
                    <Progress value={(attendance.present / attendance.total) * 100} className="h-2" />
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button className="w-full">Take Attendance</Button>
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
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Upload className="mr-2 h-4 w-4" />
                  <span>Upload Course Material</span>
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="mr-2 h-4 w-4" />
                  <span>Create Assignment</span>
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="mr-2 h-4 w-4" />
                  <span>Send Announcement</span>
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="courses" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>My Courses</CardTitle>
              <CardDescription>
                First Semester, 2023/2024 Session
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <div className="grid grid-cols-12 bg-muted/50 p-4 text-sm font-medium">
                  <div className="col-span-2">Course Code</div>
                  <div className="col-span-5">Title</div>
                  <div className="col-span-1 text-center">Units</div>
                  <div className="col-span-2 text-center">Level</div>
                  <div className="col-span-2 text-center">Actions</div>
                </div>
                <div className="divide-y">
                  {teacher.assignedCourses.map((course) => (
                    <div key={course.id} className="grid grid-cols-12 p-4 text-sm items-center">
                      <div className="col-span-2 font-medium">{course.code}</div>
                      <div className="col-span-5">{course.title}</div>
                      <div className="col-span-1 text-center">{course.units}</div>
                      <div className="col-span-2 text-center">{course.level}</div>
                      <div className="col-span-2 flex justify-center gap-2">
                        <Button variant="outline" size="sm">
                          <Users className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <FileText className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Upload className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="results" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Results Upload</CardTitle>
              <CardDescription>
                Upload and manage student results
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="course" className="text-sm font-medium">Select Course</label>
                    <select id="course" className="w-full p-2 border rounded-md">
                      <option value="">-- Select Course --</option>
                      {teacher.assignedCourses.map(course => (
                        <option key={course.id} value={course.id}>
                          {course.code} - {course.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="assessmentType" className="text-sm font-medium">Assessment Type</label>
                    <select id="assessmentType" className="w-full p-2 border rounded-md">
                      <option value="">-- Select Type --</option>
                      <option value="assignment">Assignment</option>
                      <option value="quiz">Quiz</option>
                      <option value="midterm">Mid-term Exam</option>
                      <option value="final">Final Exam</option>
                      <option value="project">Project</option>
                    </select>
                  </div>
                </div>
                
                <div className="flex flex-col md:flex-row gap-4 items-center">
                  <div className="w-full md:w-2/3">
                    <label htmlFor="file" className="text-sm font-medium block mb-2">Upload Result File (CSV)</label>
                    <div className="border-2 border-dashed rounded-md p-6 flex flex-col items-center justify-center">
                      <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                      <p className="text-sm text-center text-muted-foreground mb-2">
                        Drag and drop your CSV file here, or click to browse
                      </p>
                      <Button variant="outline" size="sm">Browse Files</Button>
                      <input type="file" className="hidden" id="file" accept=".csv,.xlsx" />
                    </div>
                  </div>
                  <div className="w-full md:w-1/3">
                    <div className="space-y-4">
                      <div className="border rounded-md p-3">
                        <h4 className="text-sm font-medium mb-2">Template Files</h4>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Result Template</span>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <Button className="w-full">Upload Results</Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="attendance" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Class Attendance</CardTitle>
              <CardDescription>
                Record and manage student attendance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <label htmlFor="attendanceCourse" className="text-sm font-medium">Select Course</label>
                    <select id="attendanceCourse" className="w-full p-2 border rounded-md">
                      <option value="">-- Select Course --</option>
                      {teacher.assignedCourses.map(course => (
                        <option key={course.id} value={course.id}>
                          {course.code} - {course.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="attendanceDate" className="text-sm font-medium">Date</label>
                    <input type="date" id="attendanceDate" className="w-full p-2 border rounded-md" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="attendanceTime" className="text-sm font-medium">Time</label>
                    <select id="attendanceTime" className="w-full p-2 border rounded-md">
                      <option value="">-- Select Time --</option>
                      <option value="08:00 - 10:00">08:00 - 10:00</option>
                      <option value="10:00 - 12:00">10:00 - 12:00</option>
                      <option value="12:00 - 14:00">12:00 - 14:00</option>
                      <option value="14:00 - 16:00">14:00 - 16:00</option>
                      <option value="16:00 - 18:00">16:00 - 18:00</option>
                    </select>
                  </div>
                </div>
                
                <div className="border rounded-md">
                  <div className="bg-muted/50 p-4 text-sm font-medium grid grid-cols-12">
                    <div className="col-span-1">#</div>
                    <div className="col-span-3">Student ID</div>
                    <div className="col-span-5">Name</div>
                    <div className="col-span-3 text-center">Status</div>
                  </div>
                  <div className="divide-y">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <div key={index} className="grid grid-cols-12 p-4 text-sm items-center">
                        <div className="col-span-1">{index + 1}</div>
                        <div className="col-span-3">BUK/CIT/19/{1000 + index}</div>
                        <div className="col-span-5">Student Name {index + 1}</div>
                        <div className="col-span-3 flex justify-center gap-2">
                          <div className="flex items-center space-x-2">
                            <input type="radio" id={`present-${index}`} name={`attendance-${index}`} className="h-4 w-4 text-primary" />
                            <label htmlFor={`present-${index}`} className="text-sm">Present</label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input type="radio" id={`absent-${index}`} name={`attendance-${index}`} className="h-4 w-4 text-destructive" />
                            <label htmlFor={`absent-${index}`} className="text-sm">Absent</label>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <Button className="ml-auto">Save Attendance</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TeacherDashboard;
