export type NavSectionId =
  | 'home'
  | 'overview'
  | 'components'
  | 'circuit'
  | 'working'
  | 'checkin-checkout'
  | 'software-architecture'
  | 'firmware'
  | 'bin-flashing'
  | 'web-architecture'
  | 'google-sheets'
  | 'system-diagrams'
  | 'offline-operation'
  | 'testing'
  | 'applications'
  | 'future-scope'
  | 'faq'
  | 'creators'
  | 'documentation';

export interface NavItem {
  id: NavSectionId;
  label: string;
  group: 'Overview' | 'Hardware & Circuit' | 'Firmware & Code' | 'Cloud & API' | 'Exhibition & Docs';
  subsections?: { id: string; label: string }[];
}

export interface HardwareComponent {
  id: string;
  number: number;
  name: string;
  shortName: string;
  protocol: string;
  voltage: string;
  gpioSummary: string;
  introduction: string;
  whatItDoes: string;
  howItWorks: string;
  workingPrinciple: string;
  specifications: { label: string; value: string }[];
  pinConfiguration: { pin: string; connection: string; role: string }[];
  whyUsed: string;
  communicationWithEsp32: string;
  practicalRole: string;
  electricalConsiderations: string;
  sourceNote: string;
  diagramRegion: { left: number; top: number; width: number; height: number; zoomScale?: number };
}

export interface CircuitGroup {
  id: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  title: string;
  componentName: string;
  gpioConnections: string[];
  powerConnections: string[];
  signalConnections: string[];
  functionSummary: string;
  explanation: string;
  wireColor: string;
  hotspot: { left: number; top: number; width: number; height: number };
}

export interface GpioPinRow {
  module: string;
  modulePin: string;
  esp32Gpio: string;
  busOrSignal: string;
  direction: 'Input' | 'Output' | 'Bidirectional' | 'Power / Ground';
  voltageLevel: string;
  notes: string;
  sourceRef: string;
}

export interface DiscrepancyItem {
  topic: string;
  circuitDiagramValue: string;
  pdfReportValue: string;
  impactAndNote: string;
}

export interface WorkingStep {
  step: number;
  title: string;
  simpleSummary: string;
  internalProcess: string;
  activeSubsystems: string[];
  lcdPreview: [string, string];
  ledState: 'Idle' | 'Green' | 'Red' | 'Blue Wi-Fi';
  buzzerState: string;
  sourcePage: string;
}

export interface CodeLineExplanation {
  lineNumber: number;
  explanation: string;
}

export interface FirmwareSection {
  id: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'K';
  title: string;
  provenance: 'Verbatim from PDF Report' | 'Partial / Described in PDF Report (Full Function Body Omitted)';
  provenanceDetail: string;
  simpleExplanation: string;
  technicalExplanation: string;
  roleInProject: string;
  inputsOutputs: { inputs: string; outputs: string };
  concepts: string[];
  keyFunctions: { name: string; signature: string; description: string }[];
  codeTitle: string;
  codeExcerpt: string;
  lineExplanations: CodeLineExplanation[];
  simpleExample: string;
}

export interface ApiEndpoint {
  method: 'GET' | 'POST';
  path: string;
  purpose: string;
  requestExample: string;
  responseExample: string;
  practicalUse: string;
  provenance: string;
}

export interface TestCaseItem {
  id: string;
  name: string;
  subsystem: string;
  procedure: string;
  expectedOutcome: string;
  verificationStatus: 'Pending Physical Verification';
}

export interface TroubleshootingItem {
  problem: string;
  possibleCause: string;
  suggestedSolution: string;
}

export interface FaqItem {
  id: number;
  category: string;
  question: string;
  simpleAnswer: string;
  technicalAnswer: string;
}

export interface PresentationSlide {
  id: number;
  title: string;
  subtitle: string;
  bulletPoints: string[];
  diagramType: 'overview' | 'hardware' | 'circuit' | 'working' | 'touch' | 'firmware' | 'bin' | 'api' | 'sheets' | 'offline' | 'testing' | 'future';
  speakerNotes: string;
}
