export interface Project {
  clientName: string;
  projectName: string;
  usage: string;
  authorization: string;
  deadline: string;
  contact: string;
  contactInfo: string;
  notes: string;
}

export type QuoteCategory = 'sketch' | 'lineart' | 'color' | 'revision' | 'rush' | 'other';

export interface QuoteItem {
  id: string;
  name: string;
  description: string;
  unitPrice: number;
  quantity: number;
  category: QuoteCategory;
}

export interface Deliverable {
  id: string;
  name: string;
  format: string;
  size: string;
  quantity: number;
  namingRule: string;
  description: string;
}

export type PreviewMode = 'simple' | 'detailed';

export interface QuoteState {
  project: Project;
  quoteItems: QuoteItem[];
  deliverables: Deliverable[];
  previewMode: PreviewMode;
  currency: string;
}

export interface QuoteActions {
  setProject: (project: Partial<Project>) => void;
  addQuoteItem: (item?: Partial<QuoteItem>) => void;
  updateQuoteItem: (id: string, updates: Partial<QuoteItem>) => void;
  removeQuoteItem: (id: string) => void;
  addDeliverable: (item?: Partial<Deliverable>) => void;
  updateDeliverable: (id: string, updates: Partial<Deliverable>) => void;
  removeDeliverable: (id: string) => void;
  setPreviewMode: (mode: PreviewMode) => void;
  setCurrency: (currency: string) => void;
  saveToLocal: () => void;
  loadFromLocal: () => boolean;
  exportToFile: () => void;
  importFromFile: (file: File) => Promise<boolean>;
  resetAll: () => void;
}
