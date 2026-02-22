
export type Role = 'Platform Admin' | 'Manager' | 'Officer' | 'Stakeholder';

export interface User {
  id: string;
  name: string;
  username: string;
  role: Role;
  company: string;
  department?: 'Environmental' | 'Social' | 'Governance';
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  contactName: string;
  email: string;
  phone: string;
  address: {
    street: string;
    region: string;
    state: string;
    country: string;
  };
  status: 'Active' | 'Onboarding' | 'Suspended';
}

export interface ESGControl {
  id: string;
  title: string;
  description?: string;
  category: 'Environmental' | 'Social' | 'Governance';
  pillar: string;
  theme: string;
  criteria: string;
  proofDocuments: string[];
  frameworks: string;
  verificationLogic: string;
  status: 'New' | 'In-Progress' | 'Approved' | 'Rejected' | 'Active' | 'Inactive' | 'Archived';
  score?: number;
  assignedTo?: string;
  source: 'Predefined' | 'AI-Extracted';
  riskLevel?: 'Low' | 'Medium' | 'High';
  mandatory?: boolean;
  keywords?: string[];
  usageCount?: number;
  lastSelectedDate?: string;
}

export interface AgentConfig {
  extraction: {
    engine: 'Docling' | 'Llama Parser';
    model: string;
    temperature: number;
    maxTokens: number;
    reasoningMode: boolean;
    confidenceThreshold: number;
    chunkSize: number;
    overlapSize: number;
    fallbackEnabled: boolean;
  };
  assessment: {
    embeddingModel: string;
    llmModel: string;
    similarityThreshold: number;
    weights: {
      environmental: number;
      social: number;
      governance: number;
    };
    explainabilityMode: boolean;
    hallucinationGuard: boolean;
  };
}

export interface RiskFlag {
  id: string;
  assessmentId: string;
  reportedBy: string;
  reason: string;
  relatedControl: string;
  managerComment?: string;
  timestamp: string;
}

export interface AgentSettings {
  extraction: {
    conversionTool: 'docling' | 'llama';
    llmModel: 'Google: Gemini 3.1 Pro Preview' | 'Qwen: Qwen3.5 Plus 2026-02-15' | 'OpenAI: GPT-4o' | 'OpenAI: GPT-4.1 Mini';
  };
  assessment: {
    embeddingModel: 'OpenAI: Text Embedding 3 Small' | 'OpenAI: Text Embedding 3 Large';
    llmModel: 'Google: Gemini 3.1 Pro Preview' | 'Qwen: Qwen3.5 Plus 2026-02-15' | 'OpenAI: GPT-4o' | 'OpenAI: GPT-4.1 Mini';
  };
}

export interface SectorStat {
  sector: string;
  percentage: number;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  role: Role;
  action: string;
  entity: string;
  timestamp: string;
}

export interface Disclosure {
  controlId: string;
  status: 'Pending' | 'Uploaded' | 'Accepted' | 'Rejected';
  uploadedFile?: string;
  fileName?: string;
  officerComment?: string;
  managerComment?: string;
  updatedAt: string;
}

export interface Assessment {
  id: string;
  name: string;
  createdAt: string;
  status: 'Active' | 'Completed';
  controls: ESGControl[];
  disclosures: Record<string, Disclosure>;
  report?: string;
}
