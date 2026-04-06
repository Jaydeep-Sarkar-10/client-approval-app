import { Badge } from "@/components/ui/badge";
import { DocStatus } from "@/contexts/DocumentContext";
import { CheckCircle2, Clock, XCircle } from "lucide-react";

const config: Record<DocStatus, { label: string; className: string; icon: React.ReactNode }> = {
  pending: {
    label: "Pending",
    className: "bg-warning/10 text-warning border-warning/20 hover:bg-warning/15",
    icon: <Clock className="h-3 w-3" />,
  },
  approved: {
    label: "Approved",
    className: "bg-success/10 text-success border-success/20 hover:bg-success/15",
    icon: <CheckCircle2 className="h-3 w-3" />,
  },
  rejected: {
    label: "Rejected",
    className: "bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/15",
    icon: <XCircle className="h-3 w-3" />,
  },
};

const StatusBadge = ({ status }: { status: DocStatus }) => {
  const c = config[status];
  return (
    <Badge variant="outline" className={`${c.className} flex items-center gap-1 font-medium`}>
      {c.icon} {c.label}
    </Badge>
  );
};

export default StatusBadge;
