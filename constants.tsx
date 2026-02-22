
import { ESGControl, User, Company, AuditLog, RiskFlag } from './types';

export const INITIAL_CONTROLS: ESGControl[] = [
  {
    id: 'G1',
    title: 'Board ESG Responsibility',
    category: 'Governance',
    pillar: 'Governance & Strategy (G)',
    theme: 'Governance Structure',
    criteria: 'Board has formal responsibility for ESG oversight',
    proofDocuments: ['Board Charter', 'ESG Policy'],
    frameworks: 'OECD CG Principles; GRI 2-9',
    verificationLogic: 'Verify ESG responsibility explicitly stated in board charter.',
    status: 'Approved',
    score: 85,
    source: 'Predefined'
  },
  {
    id: 'E1',
    title: 'Scope 1 Emissions',
    category: 'Environmental',
    pillar: 'Environmental (E)',
    theme: 'Climate & Emissions',
    criteria: 'Direct greenhouse gas emissions are quantified',
    proofDocuments: ['GHG Inventory', 'Emission Factors'],
    frameworks: 'GHG Protocol; GRI 305-1',
    verificationLogic: 'Confirm all combustion sources are listed.',
    status: 'In-Progress',
    score: 42,
    source: 'Predefined'
  },
  {
    id: 'S1',
    title: 'Workforce Demographics',
    category: 'Social',
    pillar: 'Social (S)',
    theme: 'Workforce',
    criteria: 'Diversity and inclusion metrics tracked',
    proofDocuments: ['HR Analytics Report'],
    frameworks: 'GRI 401',
    verificationLogic: 'Confirm gender and age demographics are documented.',
    status: 'Approved',
    score: 95,
    source: 'Predefined'
  }
];

export const MOCK_COMPANIES: Company[] = [
  {
    id: 'co1',
    name: 'EcoCorp Solutions',
    industry: 'Energy',
    contactName: 'Alice Green',
    email: 'alice@ecocorp.com',
    phone: '+1 555-0101',
    address: { street: '123 Solar Way', region: 'West', state: 'CA', country: 'USA' },
    status: 'Active'
  },
  {
    id: 'co2',
    name: 'FutureBuild Ltd',
    industry: 'Construction',
    contactName: 'Bob Builder',
    email: 'bob@futurebuild.com',
    phone: '+44 20 7946 0958',
    address: { street: '45 Crane Rd', region: 'London', state: 'England', country: 'UK' },
    status: 'Onboarding'
  }
];

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Super Admin', username: 'admin', role: 'Platform Admin', company: 'ESG Advisor Group' },
  { id: 'u2', name: 'Jakob Miller', username: 'jakob', role: 'Manager', company: 'EcoCorp Solutions' },
  { id: 'u3', name: 'Jean-Pierre', username: 'jp', role: 'Officer', company: 'EcoCorp Solutions', department: 'Environmental' },
  { id: 'u4', name: 'Nelson Mandela', username: 'nelson', role: 'Stakeholder', company: 'EcoCorp Solutions' },
  { id: 'u5', name: 'Sarah Social', username: 'sarah', role: 'Officer', company: 'EcoCorp Solutions', department: 'Social' },
  { id: 'u6', name: 'Gary Gov', username: 'gary', role: 'Officer', company: 'EcoCorp Solutions', department: 'Governance' }
];

export const INITIAL_ASSESSMENTS: any[] = [];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  { id: 'l1', userId: 'u1', userName: 'Super Admin', role: 'Platform Admin', action: 'Created Company', entity: 'EcoCorp Solutions', timestamp: '2023-10-27T10:00:00Z' },
  { id: 'l2', userId: 'u2', userName: 'Jakob Miller', role: 'Manager', action: 'Approved Disclosure', entity: 'G1 Control', timestamp: '2023-10-27T11:30:00Z' }
];

export const INITIAL_RISKS: RiskFlag[] = [
  { id: 'r1', assessmentId: 'A-2023-Q3', reportedBy: 'Nelson Mandela', reason: 'Emissions logic lacks verification of fugitive gas.', relatedControl: 'E1', timestamp: '2023-10-25T14:20:00Z' }
];
