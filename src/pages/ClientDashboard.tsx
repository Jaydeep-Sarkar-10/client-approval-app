import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useDocuments } from "@/contexts/DocumentContext";
import AppLayout from "@/components/AppLayout";
import StatusBadge from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, FileText, Clock, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

const ClientDashboard = () => {
  const { user } = useAuth();
  const { documents, submitDocument } = useDocuments();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const myDocs = documents.filter((d) => d.submittedBy === user?.id);
  const pending = myDocs.filter((d) => d.status === "pending").length;
  const approved = myDocs.filter((d) => d.status === "approved").length;
  const rejected = myDocs.filter((d) => d.status === "rejected").length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    submitDocument(title.trim(), description.trim(), user.id, user.name);
    toast.success("Document submitted for approval!");
    setTitle("");
    setDescription("");
    setOpen(false);
  };

  const stats = [
    { label: "Pending", value: pending, icon: Clock, color: "text-warning" },
    { label: "Approved", value: approved, icon: CheckCircle2, color: "text-success" },
    { label: "Rejected", value: rejected, icon: XCircle, color: "text-destructive" },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">My Documents</h1>
            <p className="text-muted-foreground text-sm">Submit and track your document approvals</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="h-4 w-4 mr-1" /> Submit Document</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Submit New Document</DialogTitle>
                <DialogDescription>Submit a document for admin approval</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="doc-title">Title</Label>
                  <Input id="doc-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Document title" required maxLength={100} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="doc-desc">Description</Label>
                  <Textarea id="doc-desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the document and what needs approval..." required rows={4} maxLength={500} />
                </div>
                <Button type="submit" className="w-full">Submit for Approval</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {stats.map((s) => (
            <Card key={s.label}>
              <CardContent className="p-4 flex items-center gap-3">
                <s.icon className={`h-8 w-8 ${s.color}`} />
                <div>
                  <p className="text-2xl font-bold text-foreground">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Submissions</CardTitle>
            <CardDescription>All your submitted documents</CardDescription>
          </CardHeader>
          <CardContent>
            {myDocs.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="h-10 w-10 mx-auto mb-2 opacity-40" />
                <p>No documents submitted yet.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {myDocs.map((doc) => (
                  <div key={doc.id} className="flex items-start justify-between p-4 rounded-lg border bg-card hover:bg-accent/30 transition-colors">
                    <div className="space-y-1 flex-1 mr-4">
                      <p className="font-medium text-foreground">{doc.title}</p>
                      <p className="text-sm text-muted-foreground line-clamp-1">{doc.description}</p>
                      <p className="text-xs text-muted-foreground">
                        Submitted {format(new Date(doc.submittedAt), "MMM d, yyyy 'at' h:mm a")}
                      </p>
                      {doc.reviewNote && (
                        <p className="text-xs text-muted-foreground mt-1 italic">
                          Review note: "{doc.reviewNote}"
                        </p>
                      )}
                    </div>
                    <StatusBadge status={doc.status} />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default ClientDashboard;
