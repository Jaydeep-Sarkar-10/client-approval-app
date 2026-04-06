import { createContext, useContext, useState, ReactNode } from "react";

export type DocStatus = "pending" | "approved" | "rejected";

export interface Document {
  id: string;
  title: string;
  description: string;
  status: DocStatus;
  submittedBy: string;
  submittedByName: string;
  submittedAt: string;
  reviewedAt?: string;
  reviewNote?: string;
}

interface DocumentContextType {
  documents: Document[];
  submitDocument: (title: string, description: string, userId: string, userName: string) => void;
  reviewDocument: (id: string, status: "approved" | "rejected", note: string) => void;
}

const DocumentContext = createContext<DocumentContextType | null>(null);

const INITIAL_DOCS: Document[] = [
  {
    id: "d1",
    title: "Q1 Financial Report",
    description: "Quarterly financial report for board review and approval.",
    status: "pending",
    submittedBy: "2",
    submittedByName: "John Client",
    submittedAt: "2026-03-28T10:30:00Z",
  },
  {
    id: "d2",
    title: "Marketing Budget Proposal",
    description: "Proposed budget allocation for Q2 marketing campaigns.",
    status: "approved",
    submittedBy: "2",
    submittedByName: "John Client",
    submittedAt: "2026-03-20T09:00:00Z",
    reviewedAt: "2026-03-22T14:00:00Z",
    reviewNote: "Approved. Looks good.",
  },
  {
    id: "d3",
    title: "Office Renovation Plan",
    description: "Plan and cost estimates for renovating the 3rd floor office space.",
    status: "rejected",
    submittedBy: "2",
    submittedByName: "John Client",
    submittedAt: "2026-03-15T11:00:00Z",
    reviewedAt: "2026-03-17T16:00:00Z",
    reviewNote: "Budget too high. Please revise.",
  },
];

export function DocumentProvider({ children }: { children: ReactNode }) {
  const [documents, setDocuments] = useState<Document[]>(INITIAL_DOCS);

  const submitDocument = (title: string, description: string, userId: string, userName: string) => {
    const newDoc: Document = {
      id: `d${Date.now()}`,
      title,
      description,
      status: "pending",
      submittedBy: userId,
      submittedByName: userName,
      submittedAt: new Date().toISOString(),
    };
    setDocuments((prev) => [newDoc, ...prev]);
  };

  const reviewDocument = (id: string, status: "approved" | "rejected", note: string) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === id
          ? { ...doc, status, reviewedAt: new Date().toISOString(), reviewNote: note }
          : doc
      )
    );
  };

  return (
    <DocumentContext.Provider value={{ documents, submitDocument, reviewDocument }}>
      {children}
    </DocumentContext.Provider>
  );
}

export function useDocuments() {
  const ctx = useContext(DocumentContext);
  if (!ctx) throw new Error("useDocuments must be used within DocumentProvider");
  return ctx;
}
