import { useState } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Edit, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { GET_UNIVERSITIES } from "@/hooks/graphql/queries";
import { CREATE_UNIVERSITY, UPDATE_UNIVERSITY, DELETE_UNIVERSITY } from "@/hooks/graphql/mutations";

interface University {
  id: string;
  name: string;
  location: string;
}

const Universities = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUniversity, setEditingUniversity] = useState<University | null>(null);
  const [formData, setFormData] = useState({ name: "", location: "" });

  const { data, loading, error, refetch } = useQuery(GET_UNIVERSITIES);
  const [createUniversity] = useMutation(CREATE_UNIVERSITY);
  const [updateUniversity] = useMutation(UPDATE_UNIVERSITY);
  const [deleteUniversity] = useMutation(DELETE_UNIVERSITY);

  if (loading) return <p>Loading universities...</p>;
  if (error) return <p>Error loading universities: {error.message}</p>;

  const universities: University[] = data?.universities || [];

  const filteredUniversities = universities.filter((uni) =>
    uni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    uni.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingUniversity) {
        await updateUniversity({
          variables: {
            id: editingUniversity.id,
            name: formData.name,
            location: formData.location
          }
        });
        toast({ title: "University updated successfully" });
      } else {
        await createUniversity({
          variables: {
            name: formData.name,
            location: formData.location
          }
        });
        toast({ title: "University added successfully" });
      }
      refetch();
      setIsDialogOpen(false);
      setFormData({ name: "", location: "" });
      setEditingUniversity(null);
    } catch (error) {
      console.error("Error submitting university:", error);
      toast({ title: "Error", description: "Could not save university.", variant: "destructive" });
    }
  };

  const handleEdit = (university: University) => {
    setEditingUniversity(university);
    setFormData({ name: university.name, location: university.location });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this university?")) return;
    try {
      await deleteUniversity({ variables: { id } });
      toast({ title: "University deleted successfully" });
      refetch();
    } catch (error) {
      console.error("Error deleting university:", error);
      toast({ title: "Error", description: "Could not delete university.", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Universities</h1>
          <p className="text-muted-foreground">Manage university information</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { setEditingUniversity(null); setFormData({ name: "", location: "" }); }}>
              <Plus className="mr-2 h-4 w-4" /> Add University
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingUniversity ? "Edit University" : "Add New University"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">University Name</Label>
                <Input id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
              </div>
              <div>
                <Label htmlFor="location">Location</Label>
                <Input id="location" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} required />
              </div>
              <Button type="submit" className="w-full">{editingUniversity ? "Update" : "Add"} University</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search universities..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>University Name</TableHead>
              <TableHead>Location</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUniversities.map((university) => (
              <TableRow key={university.id}>
                <TableCell className="font-medium">{university.name}</TableCell>
                <TableCell>{university.location}</TableCell>
                <TableCell className="text-right">
                  <div className="flex gap-2 justify-end">
                    <Button size="sm" variant="outline" onClick={() => handleEdit(university)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(university.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Universities;
