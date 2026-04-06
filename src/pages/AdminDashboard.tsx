import { useState } from "react";
import { useDocuments, Document } from "@/contexts/DocumentContext";
import AppLayout from "@/components/AppLayout";
import StatusBadge from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, XCircle, Clock, FileText, Inbox } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

const AdminDashboard = () => {
  const { documents, reviewDocument } = useDocuments();
  const [reviewingDoc, setReviewingDoc] = useState<Document | null>(null);
  const [reviewNote, setReviewNote] = useState("");
  const [tab, setTab] = useState("pending");

  const pending = documents.filter((d) => d.status === "pending");
  const reviewed = documents.filter((d) => d.status !== "pending");

  const handleReview = (status: "approved" | "rejected") => {
    if (!reviewingDoc) return;
    reviewDocument(reviewingDoc.id, status, reviewNote.trim());
    toast.success(`Document ${status}!`);
    setReviewingDoc(null);
    setReviewNote("");
  };

  const stats = [
    { label: "Pending Review", value: pending.length, icon: Clock, color: "text-warning" },
    { label: "Total Approved", value: documents.filter((d) => d.status === "approved").length, icon: CheckCircle2, color: "text-success" },
    { label: "Total Rejected", value: documents.filter((d) => d.status === "rejected").length, icon: XCircle, color: "text-destructive" },
  ];

  const renderDocList = (docs: Document[], showActions: boolean) => (
    docs.length === 0 ? (
      <div className="text-center py-8 text-muted-foreground">
        <Inbox className="h-10 w-10 mx-auto mb-2 opacity-40" />
        <p>No documents here.</p>
      </div>
    ) : (
      <div className="space-y-3">
        {docs.map((doc) => (
          <div key={doc.id} className="flex items-start justify-between p-4 rounded-lg border bg-card hover:bg-accent/30 transition-colors">
            <div className="space-y-1 flex-1 mr-4">
              <p className="font-medium text-foreground">{doc.title}</p>
              <p className="text-sm text-muted-foreground line-clamp-1">{doc.description}</p>
              <p className="text-xs text-muted-foreground">
                By {doc.submittedByName} · {format(new Date(doc.submittedAt), "MMM d, yyyy")}
              </p>
              {doc.reviewNote && (
                <p className="text-xs text-muted-foreground italic">Note: "{doc.reviewNote}"</p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={doc.status} />
              {showActions && (
                <Button size="sm" variant="outline" onClick={() => { setReviewingDoc(doc); setReviewNote(""); }}>
                  Review
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    )
  );

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground text-sm">Review and manage document approvals</p>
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
            <CardTitle className="text-base">Documents</CardTitle>
            <CardDescription>Manage all submitted documents</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={tab} onValueChange={setTab}>
              <TabsList className="mb-4">
                <TabsTrigger value="pending" className="flex items-center gap-1">
                  <Clock className="h-3 w-3" /> Pending ({pending.length})
                </TabsTrigger>
                <TabsTrigger value="reviewed" className="flex items-center gap-1">
                  <FileText className="h-3 w-3" /> Reviewed ({reviewed.length})
                </TabsTrigger>
              </TabsList>
              <TabsContent value="pending">{renderDocList(pending, true)}</TabsContent>
              <TabsContent value="reviewed">{renderDocList(reviewed, false)}</TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      <Dialog open={!!reviewingDoc} onOpenChange={(open) => !open && setReviewingDoc(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Review Document</DialogTitle>
            <DialogDescription>{reviewingDoc?.title}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-3 rounded-lg bg-muted text-sm">
              <p className="text-foreground">{reviewingDoc?.description}</p>
              <p className="text-xs text-muted-foreground mt-2">
                Submitted by {reviewingDoc?.submittedByName} on{" "}
                {reviewingDoc && format(new Date(reviewingDoc.submittedAt), "MMM d, yyyy")}
              </p>
            </div>
            <div className="space-y-2">
              <Label>Review Note (optional)</Label>
              <Textarea value={reviewNote} onChange={(e) => setReviewNote(e.target.value)} placeholder="Add a note for the client..." rows={3} maxLength={300} />
            </div>
            <div className="flex gap-3">
              <Button className="flex-1 bg-success hover:bg-success/90 text-success-foreground" onClick={() => handleReview("approved")}>
                <CheckCircle2 className="h-4 w-4 mr-1" /> Approve
              </Button>
              <Button variant="destructive" className="flex-1" onClick={() => handleReview("rejected")}>
                <XCircle className="h-4 w-4 mr-1" /> Reject
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
};

export default AdminDashboard;
