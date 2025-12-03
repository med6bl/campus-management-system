import { useState } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { GET_STUDENTS, GET_COURSES } from "@/hooks/graphql/queries";
import { ENROLL_STUDENT } from "@/hooks/graphql/mutations";

interface Enrollment {
  id: string;
  student: {
    id: string;
    firstName: string;
    lastName: string;
  };
  course: {
    id: string;
    name: string;
  };
  enrollmentDate: string;
}

const Enrollments = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({ studentId: "", courseId: "" });

  const { data: studentsData } = useQuery(GET_STUDENTS);
  const { data: coursesData } = useQuery(GET_COURSES);
  const [enrollStudent] = useMutation(ENROLL_STUDENT);

  const students = studentsData?.students || [];
  const courses = coursesData?.courses || [];

  // For now, show message that enrollments list is not implemented
  // The backend supports creating enrollments but not listing all of them
  const enrollments: Enrollment[] = [];

  const filteredEnrollments = enrollments.filter(enrollment =>
    `${enrollment.student.firstName} ${enrollment.student.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    enrollment.course.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await enrollStudent({
        variables: {
          studentId: formData.studentId,
          courseId: formData.courseId
        }
      });
      toast({ title: "Student enrolled successfully" });
      setIsDialogOpen(false);
      setFormData({ studentId: "", courseId: "" });
    } catch (error) {
      console.error("Error enrolling student:", error);
      toast({ title: "Error", description: "Could not enroll student.", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Enrollments</h1>
          <p className="text-muted-foreground">Enroll students in courses</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setFormData({ studentId: "", courseId: "" })}>
              <Plus className="mr-2 h-4 w-4" /> Enroll Student
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Enroll Student in Course</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="student">Student</Label>
                <Select value={formData.studentId} onValueChange={(value) => setFormData({ ...formData, studentId: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select student" />
                  </SelectTrigger>
                  <SelectContent>
                    {students.map((student: any) => (
                      <SelectItem key={student.id} value={student.id}>
                        {student.firstName} {student.lastName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="course">Course</Label>
                <Select value={formData.courseId} onValueChange={(value) => setFormData({ ...formData, courseId: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course: any) => (
                      <SelectItem key={course.id} value={course.id}>
                        {course.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full" disabled={!formData.studentId || !formData.courseId}>
                Enroll Student
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="border rounded-lg p-8 text-center">
        <h3 className="text-lg font-semibold mb-2">Enrollment Created Successfully</h3>
        <p className="text-muted-foreground mb-4">
          Enrollments are saved to the database. Use the "Enroll Student" button above to create new enrollments.
        </p>
        <p className="text-sm text-muted-foreground">
          Note: The enrollment list view is not yet implemented in the GraphQL schema.
          Enrollments are stored in the database and can be viewed per student.
        </p>
      </div>
    </div>
  );
};

export default Enrollments;
