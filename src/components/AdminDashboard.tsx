
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Admin } from "@/types";
import { UserSearch, Bell, Upload, Users, Settings, BarChart3, FileText, Search, AlertTriangle, RefreshCcw } from "lucide-react";
import { mockUsers } from "@/utils/mockData";

interface AdminDashboardProps {
  admin: Admin;
}

const AdminDashboard = ({ admin }: AdminDashboardProps) => {
  // Mock data for admin-specific content
  const systemStats = {
    activeUsers: 5248,
    newRegistrations: 342,
    pendingRequests: 87,
    systemAlerts: 12
  };

  const recentActivities = [
    { id: "1", user: "User A", activity: "New student registration", time: "2 hours ago" },
    { id: "2", user: "User B", activity: "Course registration approved", time: "5 hours ago" },
    { id: "3", user: "User C", activity: "Password reset request", time: "Yesterday" },
    { id: "4", user: "System", activity: "Database backup completed", time: "Yesterday" },
    { id: "5", user: "Admin", activity: "New announcement published", time: "2 days ago" },
  ];

  // Data for donut chart - could be rendered with a chart library in a real implementation
  const userDistribution = {
    students: 4800,
    teachers: 320,
    admins: 48,
    staff: 80
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row gap-6">
        <Card className="w-full md:w-2/3">
          <CardHeader className="flex flex-row items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={admin.avatar} alt={admin.name} />
              <AvatarFallback>{admin.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle>{admin.name}</CardTitle>
              <CardDescription className="flex flex-col gap-1">
                <span>{admin.staffId}</span>
                <span>{admin.department} | {admin.accessLevel}</span>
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
                <span className="text-sm font-medium text-muted-foreground">Role</span>
                <span className="text-lg font-semibold">CIT Admin</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-muted-foreground">Status</span>
                <Badge variant="outline" className="w-fit bg-green-50 text-green-700">Active</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="w-full md:w-1/3">
          <CardHeader>
            <CardTitle className="text-lg">System Alerts</CardTitle>
            <CardDescription>
              {new Date().toLocaleDateString()}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="rounded-full bg-amber-50 p-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
              </div>
              <div>
                <p className="font-medium">Database Storage Alert</p>
                <p className="text-sm text-muted-foreground">Storage usage reaching 85% capacity</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-full bg-red-50 p-2">
                <AlertTriangle className="h-4 w-4 text-red-500" />
              </div>
              <div>
                <p className="font-medium">Server Load High</p>
                <p className="text-sm text-muted-foreground">Registration period traffic spike</p>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              <RefreshCcw className="mr-2 h-4 w-4" />
              Check System Status
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100">
          <CardHeader className="pb-2">
            <CardDescription className="text-purple-700">Active Users</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-purple-700">{systemStats.activeUsers}</span>
              <Users className="h-5 w-5 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
          <CardHeader className="pb-2">
            <CardDescription className="text-blue-700">New Registrations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-blue-700">{systemStats.newRegistrations}</span>
              <UserSearch className="h-5 w-5 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-green-50 to-green-100">
          <CardHeader className="pb-2">
            <CardDescription className="text-green-700">Pending Requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-green-700">{systemStats.pendingRequests}</span>
              <FileText className="h-5 w-5 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-amber-50 to-amber-100">
          <CardHeader className="pb-2">
            <CardDescription className="text-amber-700">System Alerts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-amber-700">{systemStats.systemAlerts}</span>
              <Bell className="h-5 w-5 text-amber-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Activities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3 border-b pb-3 last:border-0 last:pb-0">
                      <div className="rounded-full bg-primary/10 p-2">
                        <Users className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{activity.user}</p>
                        <p className="text-sm">{activity.activity}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">View All Activities</Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">User Distribution</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <div className="h-64 w-64 mb-4 relative flex items-center justify-center">
                  {/* This would be rendered with a chart library in a real app */}
                  <div className="h-48 w-48 rounded-full border-8 border-primary flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-2xl font-bold">{Object.values(userDistribution).reduce((a, b) => a + b, 0)}</p>
                      <p className="text-sm text-muted-foreground">Total Users</p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 w-full">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-primary"></div>
                    <span className="text-sm">Students: {userDistribution.students}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                    <span className="text-sm">Teachers: {userDistribution.teachers}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-amber-500"></div>
                    <span className="text-sm">Admins: {userDistribution.admins}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-green-500"></div>
                    <span className="text-sm">Staff: {userDistribution.staff}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="col-span-1 md:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-auto py-4 flex flex-col gap-2 items-center justify-center">
                  <Bell className="h-6 w-6" />
                  <span>Send Notification</span>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex flex-col gap-2 items-center justify-center">
                  <Upload className="h-6 w-6" />
                  <span>Upload Announcement</span>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex flex-col gap-2 items-center justify-center">
                  <UserSearch className="h-6 w-6" />
                  <span>Manage Users</span>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex flex-col gap-2 items-center justify-center">
                  <Settings className="h-6 w-6" />
                  <span>System Settings</span>
                </Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">System Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>CPU Usage</span>
                    <span>45%</span>
                  </div>
                  <div className="h-2 w-full bg-muted overflow-hidden rounded-full">
                    <div className="h-full bg-green-500 w-[45%] rounded-full"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Memory Usage</span>
                    <span>65%</span>
                  </div>
                  <div className="h-2 w-full bg-muted overflow-hidden rounded-full">
                    <div className="h-full bg-amber-500 w-[65%] rounded-full"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Storage Usage</span>
                    <span>85%</span>
                  </div>
                  <div className="h-2 w-full bg-muted overflow-hidden rounded-full">
                    <div className="h-full bg-red-500 w-[85%] rounded-full"></div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  <RefreshCcw className="mr-2 h-4 w-4" />
                  Refresh Stats
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="users" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>
                Manage all users in the system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <input 
                    type="text" 
                    placeholder="Search users..." 
                    className="pl-8 w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  />
                </div>
                <Button variant="outline">
                  <Settings className="mr-2 h-4 w-4" />
                  Filters
                </Button>
                <Button>
                  <UserSearch className="mr-2 h-4 w-4" />
                  Add User
                </Button>
              </div>
              
              <div className="rounded-md border">
                <div className="grid grid-cols-12 bg-muted/50 p-4 text-sm font-medium">
                  <div className="col-span-3">Name</div>
                  <div className="col-span-3">Email</div>
                  <div className="col-span-2">Role</div>
                  <div className="col-span-2">ID</div>
                  <div className="col-span-2 text-center">Actions</div>
                </div>
                <div className="divide-y">
                  {mockUsers.map((user) => (
                    <div key={user.id} className="grid grid-cols-12 p-4 text-sm items-center">
                      <div className="col-span-3 font-medium flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={user.avatar} alt={user.name} />
                          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        {user.name}
                      </div>
                      <div className="col-span-3">{user.email}</div>
                      <div className="col-span-2">
                        <Badge 
                          variant="outline" 
                          className={
                            user.role === 'admin' ? 'bg-purple-50 text-purple-700' :
                            user.role === 'teacher' ? 'bg-blue-50 text-blue-700' :
                            'bg-green-50 text-green-700'
                          }
                        >
                          {user.role}
                        </Badge>
                      </div>
                      <div className="col-span-2">
                        {user.role === 'student' ? (user as any).studentId : (user as any).staffId}
                      </div>
                      <div className="col-span-2 flex justify-center gap-2">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="outline" size="sm" className="text-red-500">Block</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-muted-foreground">Showing 1-3 of 5,248 users</div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" disabled>
                    Previous
                  </Button>
                  <Button variant="outline" size="sm">
                    Next
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="announcements" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Announcements & Notifications</CardTitle>
              <CardDescription>
                Create and manage system announcements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">New Announcement</h3>
                  <div className="space-y-2">
                    <label htmlFor="title" className="text-sm font-medium">Title</label>
                    <input 
                      type="text" 
                      id="title" 
                      placeholder="Announcement title" 
                      className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="type" className="text-sm font-medium">Type</label>
                    <select 
                      id="type" 
                      className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    >
                      <option value="general">General</option>
                      <option value="academic">Academic</option>
                      <option value="payment">Payment</option>
                      <option value="alert">Alert</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="audience" className="text-sm font-medium">Target Audience</label>
                    <select 
                      id="audience" 
                      className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    >
                      <option value="all">All Users</option>
                      <option value="students">Students Only</option>
                      <option value="teachers">Teachers Only</option>
                      <option value="admins">Admins Only</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">Message</label>
                    <textarea 
                      id="message" 
                      placeholder="Write your announcement message here..." 
                      className="w-full min-h-[120px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    ></textarea>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline">Save Draft</Button>
                    <Button>Publish Announcement</Button>
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <h3 className="text-lg font-medium mb-4">Recent Announcements</h3>
                  <div className="rounded-md border divide-y">
                    {Array.from({ length: 3 }).map((_, index) => (
                      <div key={index} className="p-4">
                        <div className="flex justify-between mb-2">
                          <h4 className="font-medium">Announcement Title {index + 1}</h4>
                          <Badge variant="outline">General</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer ac erat sit amet nisi finibus scelerisque.
                        </p>
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-muted-foreground">Published: 2023-10-{10 + index}</span>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">Edit</Button>
                            <Button variant="ghost" size="sm" className="text-red-500">Delete</Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="analytics" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>System Analytics</CardTitle>
              <CardDescription>
                System usage and performance metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">User Activity</h3>
                  <div className="h-80 border rounded-md p-4 flex items-center justify-center">
                    <div className="flex flex-col items-center justify-center text-muted-foreground">
                      <BarChart3 className="h-12 w-12 mb-2" />
                      <p>User Activity Chart would appear here</p>
                      <p className="text-sm">(Implemented with recharts in real app)</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">System Metrics</h3>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Logins Today</span>
                        <span>1,248</span>
                      </div>
                      <div className="h-2 w-full bg-muted overflow-hidden rounded-full">
                        <div className="h-full bg-primary w-[75%] rounded-full"></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Course Registrations</span>
                        <span>845</span>
                      </div>
                      <div className="h-2 w-full bg-muted overflow-hidden rounded-full">
                        <div className="h-full bg-blue-500 w-[60%] rounded-full"></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Payments Processed</span>
                        <span>312</span>
                      </div>
                      <div className="h-2 w-full bg-muted overflow-hidden rounded-full">
                        <div className="h-full bg-green-500 w-[45%] rounded-full"></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Support Tickets</span>
                        <span>87</span>
                      </div>
                      <div className="h-2 w-full bg-muted overflow-hidden rounded-full">
                        <div className="h-full bg-amber-500 w-[25%] rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t">
                <h3 className="text-lg font-medium mb-4">Activity Logs</h3>
                <div className="rounded-md border">
                  <div className="grid grid-cols-12 bg-muted/50 p-4 text-sm font-medium">
                    <div className="col-span-3">Date & Time</div>
                    <div className="col-span-3">User</div>
                    <div className="col-span-4">Activity</div>
                    <div className="col-span-2">Status</div>
                  </div>
                  <div className="divide-y">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <div key={index} className="grid grid-cols-12 p-4 text-sm items-center">
                        <div className="col-span-3">2023-10-{10 + index} {10}:0{index}</div>
                        <div className="col-span-3">user{index}@buk.edu.ng</div>
                        <div className="col-span-4">
                          {index % 2 === 0 ? "Logged into system" : 
                           index % 3 === 0 ? "Updated profile information" : 
                           "Course registration"}
                        </div>
                        <div className="col-span-2">
                          <Badge 
                            variant="outline" 
                            className={
                              index % 2 === 0 ? 'bg-green-50 text-green-700' :
                              'bg-blue-50 text-blue-700'
                            }
                          >
                            {index % 2 === 0 ? "Success" : "Completed"}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-end mt-4">
                  <Button variant="outline">Export Logs</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminDashboard;
