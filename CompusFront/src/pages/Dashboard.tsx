import { useQuery, gql } from "@apollo/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, BookOpen, Building2, GraduationCap } from "lucide-react";

const GET_DASHBOARD_STATS = gql`
  query GetDashboardStats {
    students {
      id
    }
    courses {
      id
    }
    universities {
      id
    }
  }
`;

const Dashboard = () => {
  const { data, loading, error } = useQuery(GET_DASHBOARD_STATS);

  if (loading) return <p>Loading stats...</p>;
  if (error) return <p>Error loading stats</p>;

  const studentCount = data?.students?.length || 0;
  const courseCount = data?.courses?.length || 0;
  const universityCount = data?.universities?.length || 0;

  const stats = [
    { title: "Total Students", value: studentCount, icon: Users, color: "text-primary" },
    { title: "Total Courses", value: courseCount, icon: BookOpen, color: "text-accent" },
    { title: "Universities", value: universityCount, icon: Building2, color: "text-secondary" },
    { title: "Enrollments", value: "N/A", icon: GraduationCap, color: "text-muted-foreground" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to the Student Management System</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Select a module from the sidebar to manage data.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
