// src/pages/Courses.tsx
import { useState } from "react";
import { gql, useQuery, useMutation } from "@apollo/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Edit, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";

interface Course {
  id: string;
  name: string;
  instructor: string;
  category?: string;
  schedule: string;
}

// GraphQL
const GET_COURSES = gql`
  query GetCourses {
    courses {
      id
      name
      instructor
      category
      schedule
    }
  }
`;

const ADD_COURSE = gql`
  mutation CreateCourse($name: String!, $instructor: String!, $category: String!, $schedule: String!) {
    createCourse(name: $name, instructor: $instructor, category: $category, schedule: $schedule) {
      id
      name
      instructor
      category
      schedule
    }
  }
`;

const UPDATE_COURSE = gql`
  mutation UpdateCourse($id: ID!, $name: String, $instructor: String, $category: String, $schedule: String) {
    updateCourse(id: $id, name: $name, instructor: $instructor, category: $category, schedule: $schedule) {
      id
      name
      instructor
      category
      schedule
    }
  }
`;

const DELETE_COURSE = gql`
  mutation DeleteCourse($id: ID!) {
    deleteCourse(id: $id)
  }
`;

export default function Courses() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [formData, setFormData] = useState<Omit<Course, "id">>({
    name: "",
    instructor: "",
    category: "",
    schedule: "",
  });

  const { data, loading, error, refetch } = useQuery(GET_COURSES);
  const [createCourse] = useMutation(ADD_COURSE);
  const [updateCourse] = useMutation(UPDATE_COURSE);
  const [deleteCourse] = useMutation(DELETE_COURSE);

  if (loading) return <p>Loading courses...</p>;
  if (error) return <p>Error loading courses</p>;

  const courses: Course[] = data?.courses || [];
  const filteredCourses = courses.filter(
    (course) =>
      course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Add or Update
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingCourse) {
        await updateCourse({
          variables: {
            id: editingCourse.id,
            name: formData.name,
            instructor: formData.instructor,
            category: formData.category,
            schedule: formData.schedule
          }
        });
        toast({ title: "Course updated successfully" });
      } else {
        await createCourse({
          variables: {
            name: formData.name,
            instructor: formData.instructor,
            category: formData.category,
            schedule: formData.schedule
          }
        });
        toast({ title: "Course added successfully" });
      }
      refetch();
      setIsDialogOpen(false);
      setEditingCourse(null);
      setFormData({ name: "", instructor: "", category: "", schedule: "" });
    } catch (err: any) {
      console.error(err);
      toast({ title: "Error saving course", description: err.message });
    }
  };

  // Edit
  const handleEdit = (course: Course) => {
    setEditingCourse(course);
    setFormData(course);
    setIsDialogOpen(true);
  };

  // Delete
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this course?")) return;
    try {
      await deleteCourse({ variables: { id } });
      toast({ title: "Course deleted successfully" });
      refetch();
    } catch (err: any) {
      console.error(err);
      toast({ title: "Error deleting course", description: err.message });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Courses</h1>
          <p className="text-muted-foreground">Manage course catalog</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setEditingCourse(null);
                setFormData({ name: "", instructor: "", category: "", schedule: "" });
              }}
            >
              <Plus className="mr-2 h-4 w-4" /> Add Course
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingCourse ? "Edit Course" : "Add New Course"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Label>Course Name</Label>
              <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />

              <Label>Instructor</Label>
              <Input value={formData.instructor} onChange={(e) => setFormData({ ...formData, instructor: e.target.value })} required />

              <Label>Category</Label>
              <Input value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} />

              <Label>Schedule</Label>
              <Input value={formData.schedule} onChange={(e) => setFormData({ ...formData, schedule: e.target.value })} required />

              <Button type="submit" className="w-full">{editingCourse ? "Update" : "Add"} Course</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search courses..." className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
      </div>

      {/* Table */}
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Course Name</TableHead>
              <TableHead>Instructor</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Schedule</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCourses.map((course) => (
              <TableRow key={course.id}>
                <TableCell>{course.name}</TableCell>
                <TableCell>{course.instructor}</TableCell>
                <TableCell>{course.category}</TableCell>
                <TableCell>{course.schedule}</TableCell>
                <TableCell className="text-right flex gap-2 justify-end">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(course)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(course.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
