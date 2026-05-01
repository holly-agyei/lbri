/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, Component } from 'react';
import { 
  LayoutDashboard,
  FileText,
  Map,
  Users,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
  Upload,
  Lock,
  Send,
  X,
  Bot,
  ChevronLeft,
  Search,
  Plus,
  MessageSquare,
  TrendingUp,
  DollarSign,
  Building2,
  Waves,
  Ship,
  Anchor,
  Zap,
  Wind,
  Droplets,
  Plane,
  HardHat,
  Mountain,
  Activity,
  Shield,
  HelpCircle,
  Briefcase,
  ExternalLink,
  Check,
  Award,
  Users2,
  UserCircle,
  Play,
  Sparkles,
  Menu,
  Video,
  ChevronDown,
  Globe,
  Filter,
  Heart,
  Share2,
  Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { signIn, logOut, onAuthStateChangedMock, MockUser } from './firebase';
import { getGeminiResponse } from './lib/gemini';

const RFP_ICONS: Record<string, any> = {
  '1': Waves,
  '2': Ship,
  '3': Anchor,
  '4': Mountain,
  '5': Wind,
  '6': Waves,
  '7': Droplets,
  '8': Plane,
  '9': HardHat,
  '10': Building2,
  '11': Zap,
  '12': Shield,
};

const FALLBACK_CARD_IMAGE = 'https://images.unsplash.com/photo-1718314786551-798f1398a7b1?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hpcHlhcmR8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000';

const PROFILE_PHOTOS: Record<string, string> = {
  'Holly Agyei': 'https://randomuser.me/api/portraits/med/men/75.jpg',
  'Bayou Marine Fabrication LLC': 'https://randomuser.me/api/portraits/med/men/75.jpg',
  'Thibodaux Construction LLC': 'https://randomuser.me/api/portraits/med/men/52.jpg',
  'Gulf Coast Electric LLC': 'https://randomuser.me/api/portraits/med/men/44.jpg',
  'Lafourche Logistics Corp': 'https://randomuser.me/api/portraits/med/women/68.jpg',
  'Offshore Supply Partners': 'https://randomuser.me/api/portraits/med/men/36.jpg',
  'South Delta Safety LLC': 'https://randomuser.me/api/portraits/med/men/41.jpg',
  'Marcus Rivera': 'https://randomuser.me/api/portraits/med/men/32.jpg',
  'Sarah Baker': 'https://randomuser.me/api/portraits/med/women/44.jpg',
  'Priya Sharma': 'https://randomuser.me/api/portraits/med/women/63.jpg',
  'Deja Morrison': 'https://randomuser.me/api/portraits/med/women/79.jpg',
};

const getProfilePhoto = (name: string) =>
  PROFILE_PHOTOS[name] || 'https://randomuser.me/api/portraits/med/lego/1.jpg';

const RFP_VISUALS: Record<string, { image: string; accent: string; eyebrow: string; note: string; imagePosition?: string }> = {
  '1': {
    image: 'https://images.unsplash.com/photo-1562767798-5aaf73d80c18?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8d2V0bGFuZHN8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000',
    accent: '#0f766e',
    eyebrow: 'Coastal Barrier',
    note: 'High resilience priority',
    imagePosition: 'center 56%',
  },
  '2': {
    image: 'https://images.unsplash.com/photo-1718314786551-798f1398a7b1?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hpcHlhcmR8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000',
    accent: '#1d4ed8',
    eyebrow: 'Port Expansion',
    note: 'Marine berth works',
    imagePosition: 'center 58%',
  },
  '3': {
    image: 'https://images.unsplash.com/photo-1647334881529-e579d0c5f5b4?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNoaXB5YXJkfGVufDB8fDB8fHww&ixlib=rb-4.1.0&q=60&w=3000',
    accent: '#0f172a',
    eyebrow: 'Defense Fabrication',
    note: 'Precision systems package',
    imagePosition: 'center 42%',
  },
  '4': {
    image: 'https://images.unsplash.com/photo-1566818421132-700d4b3ceeb7?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHdldGxhbmRzfGVufDB8fDB8fHww&ixlib=rb-4.1.0&q=60&w=3000',
    accent: '#9a3412',
    eyebrow: 'Marsh Recovery',
    note: 'Public works support',
    imagePosition: 'center 52%',
  },
  '5': {
    image: 'https://images.unsplash.com/photo-1706637839992-ccec411d4cbf?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNoaXB5YXJkfGVufDB8fDB8fHww&ixlib=rb-4.1.0&q=60&w=3000',
    accent: '#7c3aed',
    eyebrow: 'Energy Transition',
    note: 'Private terminal buildout',
    imagePosition: 'center 48%',
  },
  '6': {
    image: 'https://images.unsplash.com/photo-1466779561253-0a08336ba2ab?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHNoaXB5YXJkfGVufDB8fDB8fHww&ixlib=rb-4.1.0&q=60&w=3000',
    accent: '#1d4ed8',
    eyebrow: 'Jetty Reinforcement',
    note: 'Federal coastal scope',
    imagePosition: 'center 62%',
  },
  '7': {
    image: 'https://images.unsplash.com/photo-1561702469-c4239ced3f47?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8c2hpcHlhcmR8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000',
    accent: '#047857',
    eyebrow: 'Utilities Modernization',
    note: 'Parish infrastructure refresh',
    imagePosition: 'center 50%',
  },
  '8': {
    image: 'https://images.unsplash.com/photo-1763149191834-471c980404f6?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=80&w=1200',
    accent: '#475569',
    eyebrow: 'Aviation Works',
    note: 'Coast Guard helidecks',
    imagePosition: 'center 68%',
  },
  '9': {
    image: 'https://images.unsplash.com/photo-1561702469-c4239ced3f47?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8c2hpcHlhcmR8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000',
    accent: '#0f766e',
    eyebrow: 'Canal Gates',
    note: 'Storm-control fabrication',
    imagePosition: 'center 56%',
  },
  '10': {
    image: 'https://images.unsplash.com/photo-1718314786551-798f1398a7b1?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hpcHlhcmR8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000',
    accent: '#b45309',
    eyebrow: 'Emergency Housing',
    note: 'Disaster recovery response',
    imagePosition: 'center 52%',
  },
  '11': {
    image: 'https://images.unsplash.com/photo-1626315869436-d6781ba69d6e?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG9zcGl0YWwlMjBleHRlcmlvcnxlbnwwfHwwfHx8MA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000',
    accent: '#be123c',
    eyebrow: 'Clinic Resilience',
    note: 'Healthcare retrofit',
    imagePosition: 'center 46%',
  },
  '12': {
    image: 'https://images.unsplash.com/photo-1647334881529-e579d0c5f5b4?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNoaXB5YXJkfGVufDB8fDB8fHww&ixlib=rb-4.1.0&q=60&w=3000',
    accent: '#4338ca',
    eyebrow: 'Harbor Stabilization',
    note: 'Bulkhead resilience phase',
    imagePosition: 'center 58%',
  },
};

// --- Types ---
type Screen = 'onboarding' | 'dashboard' | 'rfp_detail' | 'fractional_rfp' | 'bid_readiness' | 'tracker';
type DashboardFilter = 'All' | 'Federal' | 'State' | 'Local' | 'Private';

const DASHBOARD_FILTERS: DashboardFilter[] = ['All', 'Federal', 'State', 'Local', 'Private'];

const NAV_ITEMS: { screen: Screen; label: string; icon: any }[] = [
  { screen: 'onboarding', label: 'Company Profile', icon: Plus },
  { screen: 'dashboard', label: 'RFP Matches', icon: FileText },
  { screen: 'fractional_rfp', label: 'Fractional RFP', icon: Briefcase },
  { screen: 'bid_readiness', label: 'Bid Readiness', icon: LayoutDashboard },
  { screen: 'tracker', label: 'Pipeline Tracker', icon: Map },
];

const parseCurrency = (value: string) => Number(value.replace(/[$,]/g, ''));

const formatCompactCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);

const parseDeadline = (value: string) => new Date(value);

const formatDeadline = (value: string) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(parseDeadline(value));

const shortenText = (value: string, maxLength: number) =>
  value.length <= maxLength ? value : `${value.slice(0, maxLength).trimEnd()}...`;

const Logo = ({ size = 'md', showBg = false }: { size?: 'sm' | 'md' | 'lg', showBg?: boolean }) => {
  const scale = size === 'sm' ? 0.5 : size === 'md' ? 0.75 : 1;
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: `${10 * scale}px`,
    backgroundColor: showBg ? '#f4f3ea' : 'transparent',
    padding: showBg ? `${10 * scale}px ${20 * scale}px` : '0',
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    borderRadius: showBg ? '12px' : '0',
  };

  const svgSize = 48 * scale;
  const fontSize = 46 * scale;

  return (
    <div style={containerStyle}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#4A84D6" width={svgSize} height={svgSize} style={{ transform: 'rotate(45deg)' }}>
        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
      </svg>
      <div style={{ fontSize: `${fontSize}px`, fontWeight: 800, letterSpacing: '-1px', marginTop: `${4 * scale}px`, lineHeight: 1 }}>
        <span style={{ color: '#4A84D6' }}>LBRI</span><span style={{ color: '#2D436B' }}> Platform</span>
      </div>
    </div>
  );
};

interface BusinessProfile {
  founderName: string;
  businessName: string;
  businessType: string;
  location: string;
  founded: string;
  employees: number;
  revenue: number;
  profitMargin: number;
  ein: string;
  certifications: string[];
  integrations: {
    salesforce: boolean;
    gusto: boolean;
    quickbooks: boolean;
    stripe: boolean;
    hubspot: boolean;
    slack: boolean;
  };
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

// --- Mock Data ---
const INITIAL_PROFILE: BusinessProfile = {
  founderName: "Holly Agyei",
  businessName: "Bayou Marine Fabrication LLC",
  businessType: "Marine Construction & Fabrication",
  location: "Lafourche Parish, Louisiana",
  founded: "2015",
  employees: 24,
  revenue: 1250000,
  profitMargin: 12.5,
  ein: "83-2094571",
  certifications: ["HUBZone", "MBE", "SDVOSB"],
  integrations: {
    salesforce: true,
    gusto: true,
    quickbooks: true,
    stripe: false,
    hubspot: false,
    slack: true
  }
};

const normalizeProfile = (profile: BusinessProfile): BusinessProfile =>
  profile.founderName === "David Holy" || profile.founderName === "Holy Agyei"
    ? { ...profile, founderName: "Holly Agyei" }
    : profile;

const RFPS = [
  { 
    id: '1', 
    name: 'Coastal Restoration & Flood Wall Infrastructure', 
    org: 'USACE / CPRA Louisiana', 
    amount: '$3,800,000', 
    match: 94, 
    deadline: 'May 30, 2026', 
    tags: ['Federal', 'Infrastructure'],
    description: 'Prime contract for structural marine installation and flood wall reinforcement in Bayou Lafourche and surrounding marshes.'
  },
  { 
    id: '2', 
    name: 'Port Fourchon Berth Maintenance & Expansion', 
    org: 'GLPC (Port Fourchon)', 
    amount: '$1,250,000', 
    match: 91, 
    deadline: 'Jun 15, 2026', 
    tags: ['State', 'Marine'],
    description: 'Specialized fabrication of berth reinforcements and heavy-lift dock maintenance services for offshore support vessels.'
  },
  { 
    id: '3', 
    name: 'Department of Navy: Marine Propulsion Fabrication', 
    org: 'Department of the Navy', 
    amount: '$650,000', 
    match: 86, 
    deadline: 'Jul 20, 2026', 
    tags: ['Federal', 'Services'],
    description: 'High-precision fabrication and welding services for Tier 2 marine propulsion housing components.'
  },
  { 
    id: '4', 
    name: 'Regional Marsh Restoration - Dredging Support', 
    org: 'Louisiana State Procurement', 
    amount: '$1,400,000', 
    match: 82, 
    deadline: 'Aug 5, 2026', 
    tags: ['Local', 'Public Works'],
    description: 'Fabrication of steel pontoons and dredging support infrastructure for wide-scale parish land reclamation projects.'
  },
  { 
    id: '5', 
    name: 'Offshore Energy Terminal Subcontracting', 
    org: 'Private Infrastructure Fund', 
    amount: '$900,000', 
    match: 42, 
    deadline: 'Sep 1, 2026', 
    tags: ['Private', 'Energy'],
    description: 'Subcontracting opportunities for structural steel fabrication for the next-gen offshore wind transition terminal.'
  },
  {
    id: '6',
    name: 'Grand Isle Jetty Reinforcement Phase II',
    org: 'US Army Corps of Engineers',
    amount: '$2,100,000',
    match: 89,
    deadline: 'Jun 22, 2026',
    tags: ['Federal', 'Coastal'],
    description: 'Deployment of armor stone and specialized concrete blocks for jetty stabilization at Caminada Pass.'
  },
  {
    id: '7',
    name: 'Lafourche Parish Pump Station Modernization',
    org: 'Parish of Lafourche',
    amount: '$4,200,000',
    match: 93,
    deadline: 'Jul 10, 2026',
    tags: ['Local', 'Utilities'],
    description: 'Replacing aging pump components and fabricating custom intake screens for multiple parish drainage stations.'
  },
  {
    id: '8',
    name: 'Marine Helipad Structural Overhaul',
    org: 'US Coast Guard',
    amount: '$780,000',
    match: 85,
    deadline: 'Aug 15, 2026',
    tags: ['Federal', 'Aviation'],
    description: 'Heavy-duty steel mesh replacement and structural validation of marine helidecks across Area 7 stations.'
  },
  {
    id: '9',
    name: 'Houma Navigation Canal Gate Fabrication',
    org: 'Louisiana DOTD',
    amount: '$1,780,000',
    match: 88,
    deadline: 'Jun 28, 2026',
    tags: ['State', 'Infrastructure'],
    description: 'Fabrication of corrosion-resistant canal gates and mounting hardware for storm surge control upgrades.'
  },
  {
    id: '10',
    name: 'FEMA Region 6 Emergency Housing Modules',
    org: 'FEMA Region 6',
    amount: '$2,950,000',
    match: 84,
    deadline: 'Jul 8, 2026',
    tags: ['Federal', 'Disaster Recovery'],
    description: 'Manufacture and staged deployment of modular recovery units supporting post-storm housing operations.'
  },
  {
    id: '11',
    name: 'Bayou Health Clinic Backup Power Retrofit',
    org: 'Lafourche Community Health',
    amount: '$540,000',
    match: 79,
    deadline: 'Aug 22, 2026',
    tags: ['Private', 'Healthcare'],
    description: 'Electrical retrofit, generator pads, and structural reinforcement for resilient community clinic operations.'
  },
  {
    id: '12',
    name: 'Leeville Harbor Bulkhead Stabilization',
    org: 'Greater Lafourche Port Commission',
    amount: '$1,120,000',
    match: 90,
    deadline: 'Sep 12, 2026',
    tags: ['Local', 'Marine'],
    description: 'Bulkhead stabilization, anchor systems, and dock-edge steel fabrication for harbor resilience improvements.'
  }
];

const BUSINESS_APPS = [
  { id: 'salesforce', name: 'Salesforce', category: 'CRM', color: 'bg-blue-500', icon: '☁' },
  { id: 'gusto', name: 'Gusto', category: 'Payroll', color: 'bg-orange-500', icon: 'G' },
  { id: 'quickbooks', name: 'QuickBooks', category: 'Accounting', color: 'bg-green-600', icon: 'Q' },
  { id: 'stripe', name: 'Stripe', category: 'Payments', color: 'bg-indigo-600', icon: 'S' },
  { id: 'hubspot', name: 'HubSpot', category: 'Marketing', color: 'bg-orange-600', icon: 'H' },
  { id: 'slack', name: 'Slack', category: 'Communication', color: 'bg-purple-600', icon: 'S' },
  { id: 'xero', name: 'Xero', category: 'Accounting', color: 'bg-blue-400', icon: 'X' },
  { id: 'shopify', name: 'Shopify', category: 'E-commerce', color: 'bg-green-500', icon: 'S' },
  { id: 'zendesk', name: 'Zendesk', category: 'Support', color: 'bg-green-900', icon: 'Z' },
  { id: 'notion', name: 'Notion', category: 'Docs', color: 'bg-black', icon: 'N' },
  { id: 'airtable', name: 'Airtable', category: 'Database', color: 'bg-blue-600', icon: 'A' },
  { id: 'mailchimp', name: 'Mailchimp', category: 'Marketing', color: 'bg-yellow-400', icon: 'M' },
];

// --- Components ---

const Badge = ({ children, variant = 'green', className = '' }: { children: React.ReactNode, variant?: 'green' | 'yellow' | 'red' | 'blue' | 'purple', className?: string, key?: any }) => (
  <span className={`badge badge-${variant} ${className}`}>{children}</span>
);

const NavTab = ({ active, label, onClick, icon: Icon }: { active: boolean, label: string, onClick: () => void, icon: any }) => (
  <button 
    onClick={onClick}
    className={`group flex items-center gap-2.5 whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-semibold transition-[background-color,border-color,color,box-shadow] duration-200 ${
      active 
        ? 'border-[var(--green)] bg-[var(--green)] text-white shadow-[0_4px_12px_rgba(26,158,94,0.2)]' 
        : 'border-slate-200 bg-white text-[var(--text2)] hover:border-slate-300 hover:bg-slate-50 hover:text-slate-700'
    }`}
  >
    <Icon size={17} className={active ? 'text-white' : 'text-slate-500 transition-colors group-hover:text-slate-700'} />
    <span className="hidden whitespace-nowrap md:inline">{label}</span>
  </button>
);

// --- Error Boundary ---
interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: any;
}

class ErrorBoundary extends React.Component<any, ErrorBoundaryState> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--bg)]">
          <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-[var(--border)] text-center space-y-6">
            <div className="w-16 h-16 bg-[var(--red-light)] text-[var(--red)] rounded-full flex items-center justify-center mx-auto">
              <AlertCircle size={32} />
            </div>
            <h2 className="text-2xl font-display">Something went wrong</h2>
            <p className="text-[var(--text2)] text-sm">
              {this.state.error?.message || "An unexpected error occurred. Please try refreshing the page."}
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="btn-primary w-full"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [user, setUser] = useState<MockUser | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [selectedRfp, setSelectedRfp] = useState<(typeof RFPS)[number] | null>(RFPS[0]);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [profile, setProfile] = useState<BusinessProfile>(INITIAL_PROFILE);
  const [dashboardFilter, setDashboardFilter] = useState<DashboardFilter>('All');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [demoStep, setDemoStep] = useState(0);
  const [showDemoRoadmap, setShowDemoRoadmap] = useState(false);

  const demoFeatures = [
    { id: 'matching', title: 'Open RFP Matches', icon: Search },
    { id: 'drafting', title: 'Fractional RFP Engine', icon: Bot },
    { id: 'chatbot', title: 'The Jargon Chatbot', icon: MessageSquare },
    { id: 'connection', title: 'Peer Mentor Network', icon: Users2 },
    { id: 'mentorship', title: 'Live Mentorship Sessions', icon: Video },
  ];
  const [qbConnecting, setQbConnecting] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);
  const [isAutoFilling, setIsAutoFilling] = useState(false);
  const [uploadedDocs, setUploadedDocs] = useState([
    { name: 'WBE_Certification_2024.pdf', size: '1.2 MB' },
    { name: 'Business_Plan_2024.pdf', size: '2.8 MB' }
  ]);
  const filteredRfps = RFPS.filter((rfp) => dashboardFilter === 'All' || rfp.tags.includes(dashboardFilter));
  const dashboardPreviewRfps = filteredRfps.slice(0, 9);
  const hiddenDashboardCount = Math.max(filteredRfps.length - dashboardPreviewRfps.length, 0);
  const rfpsSortedByDeadline = [...RFPS].sort((a, b) => parseDeadline(a.deadline).getTime() - parseDeadline(b.deadline).getTime());
  const totalMatchedValue = RFPS.reduce((sum, rfp) => sum + parseCurrency(rfp.amount), 0);
  const highFitMatches = RFPS.filter((rfp) => rfp.match >= 90).length;
  const bidReadyCount = RFPS.filter((rfp) => rfp.match >= 85).length;
  const consortiumLeadCount = RFPS.filter((rfp) => parseCurrency(rfp.amount) >= 1000000).length;
  const upcomingDeadlines = rfpsSortedByDeadline.slice(0, 4);
  const partnershipOpportunities = RFPS.filter((rfp) => rfp.match >= 80 && parseCurrency(rfp.amount) >= 1000000).slice(0, 3);
  const selectedRfpVisual = selectedRfp
    ? (RFP_VISUALS[selectedRfp.id] || {
        image: FALLBACK_CARD_IMAGE,
        accent: '#0f172a',
        eyebrow: 'Opportunity',
        note: 'Active procurement',
        imagePosition: 'center',
      })
    : null;
  const openRfpDetail = (rfp: (typeof RFPS)[number]) => {
    setSelectedRfp(rfp);
    setCurrentScreen('rfp_detail');
  };
  const trackerColumns = [
    {
      id: 'specs',
      title: 'Gathering Specs',
      dotColor: 'bg-slate-300',
      cards: [
        { rfp: RFPS[0], compliance: 48, footer: 'Due Jul 15' },
        { rfp: RFPS[1], compliance: 12, footer: 'Due Sep 15' },
      ],
    },
    {
      id: 'submitted',
      title: 'Bid Submitted',
      dotColor: 'bg-blue-500',
      cards: [
        { rfp: RFPS[9], status: 'PENDING', statusColor: 'text-blue-600 bg-blue-50 border-blue-200', footer: 'Bid May 10' },
        { rfp: RFPS[11], status: 'PENDING', statusColor: 'text-blue-600 bg-blue-50 border-blue-200', footer: 'Bid Feb 28' },
      ],
    },
    {
      id: 'review',
      title: 'Under Review',
      dotColor: 'bg-indigo-500',
      cards: [
        { rfp: RFPS[3], status: 'INTERVIEW SCHEDULED', statusColor: 'text-indigo-600 bg-indigo-50 border-indigo-200', footer: 'Board Review' },
      ],
    },
    {
      id: 'awarded',
      title: 'Term Awarded',
      dotColor: 'bg-emerald-500',
      cards: [
        { rfp: RFPS[6], status: 'AWARDED', statusColor: 'text-emerald-600 bg-emerald-50 border-emerald-200', hasCheck: true, footer: 'Awarded Mar 8' },
      ],
    },
  ];

  useEffect(() => {
    setIsMobileNavOpen(false);
  }, [currentScreen]);

  useEffect(() => {
    const unsubscribe = onAuthStateChangedMock((u) => {
      setUser(u);
      setIsAuthReady(true);
      if (u) {
        // Load profile from localStorage
        const savedProfile = localStorage.getItem(`profile_${u.uid}`);
        if (savedProfile) {
          const parsedProfile = JSON.parse(savedProfile) as BusinessProfile;
          const normalizedProfile = normalizeProfile(parsedProfile);
          setProfile(normalizedProfile);
          if (normalizedProfile.founderName !== parsedProfile.founderName) {
            localStorage.setItem(`profile_${u.uid}`, JSON.stringify(normalizedProfile));
          }
        } else {
          localStorage.setItem(`profile_${u.uid}`, JSON.stringify(INITIAL_PROFILE));
          setProfile(INITIAL_PROFILE);
        }

        // Load chat history from localStorage
        const savedChat = localStorage.getItem(`chat_${u.uid}`);
        if (savedChat) {
          setChatHistory(JSON.parse(savedChat));
        }
      }
    });
    return unsubscribe;
  }, []);

  // Persistence for profile
  useEffect(() => {
    if (user && profile) {
      localStorage.setItem(`profile_${user.uid}`, JSON.stringify(profile));
    }
  }, [profile, user]);

  // Persistence for chat
  useEffect(() => {
    if (user && chatHistory.length > 0) {
      localStorage.setItem(`chat_${user.uid}`, JSON.stringify(chatHistory));
    }
  }, [chatHistory, user]);

  const handleConnectQB = () => {
    setQbConnecting(true);
    setTimeout(() => {
      setProfile(prev => ({
        ...prev,
        integrations: { ...prev.integrations, quickbooks: true }
      }));
      setQbConnecting(false);
    }, 1800);
  };

  const handleUpload = () => {
    const newDoc = { name: 'IRS_Form_941_Q4.pdf', size: '840 KB' };
    setUploadedDocs(prev => [...prev, newDoc]);
  };

  const sendMessage = async (text: string) => {
    if (!user || !text.trim()) return;
    
    const newUserMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text,
      timestamp: new Date().toISOString()
    };

    setChatHistory(prev => [...prev, newUserMsg]);

    const history = chatHistory.map(m => ({ role: m.role, parts: [{ text: m.text }] }));
    const stream = await getGeminiResponse(history, text, profile);
    
    let botText = "";
    const botMsgId = (Date.now() + 1).toString();
    
    setChatHistory(prev => [...prev, {
      id: botMsgId,
      role: 'model',
      text: "",
      timestamp: new Date().toISOString()
    }]);

    try {
      for await (const chunk of stream) {
        botText += chunk.text;
        setChatHistory(prev => prev.map(m => m.id === botMsgId ? { ...m, text: botText } : m));
      }
    } catch (error) {
      console.error("Chat error:", error);
      setChatHistory(prev => prev.map(m => m.id === botMsgId ? { ...m, text: "Sorry, I'm having trouble connecting right now. Please try again." } : m));
    }
  };

  const [isSigningIn, setIsSigningIn] = useState(false);
  const [signInError, setSignInError] = useState<string | null>(null);

  const handleSignIn = async () => {
    if (isSigningIn) return;
    setIsSigningIn(true);
    setSignInError(null);
    try {
      await signIn();
    } catch (error: any) {
      console.error("Sign in failed", error);
      setSignInError(error.message || "An unexpected error occurred during sign-in.");
    } finally {
      setIsSigningIn(false);
    }
  };

  if (!isAuthReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-10 h-10 border-4 border-[var(--green-light)] border-t-[var(--green)] rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-white selection:bg-[var(--green-light)] selection:text-[var(--green)]">
        {/* Landing Nav */}
        <nav className="fixed top-0 left-0 right-0 h-[70px] bg-white/80 backdrop-blur-md z-[100] px-6 flex items-center justify-between border-b border-[var(--border)]">
          <div className="flex items-center gap-2">
            <Logo size="sm" />
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-[var(--text2)]">
            <a href="#features" className="hover:text-[var(--green)] transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-[var(--green)] transition-colors">How it Works</a>
            <a href="#pricing" className="hover:text-[var(--green)] transition-colors">Pricing</a>
          </div>
          <button 
            onClick={handleSignIn} 
            disabled={isSigningIn}
            className="btn-primary py-2 px-6 text-sm flex items-center gap-2"
          >
            {isSigningIn ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : null}
            {isSigningIn ? 'Signing in...' : 'Get Started'}
          </button>
        </nav>

        {/* Hero Section */}
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--green-light)] text-[var(--green)] rounded-full text-xs font-bold border border-[var(--green-mid)]">
                <TrendingUp size={14} />
                Lafourche Business Recovery Initiative (LBRI)
              </div>
              <h1 className="text-5xl md:text-7xl font-display leading-[1.1]">
                Scale your business. <br />
                <span className="text-[var(--green)]">Restore our Parish.</span>
              </h1>
              <p className="text-xl text-[var(--text2)] max-w-[500px] leading-relaxed">
                Connecting Lafourche small businesses to the $183B federal contract market. We build the door to economic and healthcare recovery.
              </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={handleSignIn} 
              disabled={isSigningIn}
              className="btn-primary py-4 px-8 text-lg flex items-center justify-center gap-3"
            >
              {isSigningIn ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
              )}
              {isSigningIn ? 'Signing in...' : 'Sign in with Google'}
            </button>
            <button onClick={() => setIsDemoMode(true)} className="btn-secondary py-4 px-8 text-lg flex items-center gap-2">
              <Play size={20} /> View Slide Demos
            </button>
          </div>

              {signInError && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-[var(--red-light)] border border-[var(--red)] rounded-xl text-[var(--red)] text-sm flex items-center gap-3"
                >
                  <AlertCircle size={18} />
                  {signInError}
                </motion.div>
              )}
              <div className="flex items-center gap-4 pt-4">
                <div className="flex -space-x-3">
                  {['SB', 'MR', 'DH', 'TC'].map((init, i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white shadow-sm bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
                      {init}
                    </div>
                  ))}
                </div>
                <div className="text-sm text-[var(--text3)]">
                  <span className="font-bold text-[var(--text)]">500+ businesses</span> already funded
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 bg-white rounded-3xl shadow-[var(--shadow-lg)] border border-[var(--border)] overflow-hidden flex items-center justify-center bg-slate-50 aspect-video">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-[var(--green-light)] rounded-2xl flex items-center justify-center text-[var(--green)] mx-auto">
                    <LayoutDashboard size={32} />
                  </div>
                  <div className="text-slate-900 font-display text-xl px-8">Intelligent RFP & Compliance Dashboard</div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent pointer-events-none"></div>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-4 right-0 z-20 rounded-2xl border border-[var(--border)] bg-white p-4 shadow-xl md:-top-6 md:-right-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[var(--green-light)] rounded-full flex items-center justify-center text-[var(--green)]">
                    <DollarSign size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-[var(--text3)] uppercase">Matched Funding</div>
                    <div className="text-lg font-display">$2.4M</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-[var(--border)] z-20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[var(--blue-light)] rounded-full flex items-center justify-center text-[var(--blue)]">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-[var(--text3)] uppercase">Application Score</div>
                    <div className="text-lg font-display">94%</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 bg-[var(--bg)] px-6">
          <div className="max-w-6xl mx-auto space-y-16">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-display">Built for the Modern Founder</h2>
              <p className="text-[var(--text2)] max-w-2xl mx-auto">Everything you need to secure non-dilutive capital without the headache of manual searching and paperwork.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
              {[
                { 
                  icon: Search, 
                  title: 'RFP Match Engine', 
                  desc: 'Semantic search matches your business to SAM.gov and LaPAC contracts based on true capability, not just keywords.', 
                  aha: 'Finding the right contract is no longer 10% of the battle—it\'s instant.',
                  color: 'var(--green)' 
                },
                { 
                  icon: Bot, 
                  title: 'Fractional RFP Engine', 
                  desc: 'Bid collectively for contracts >$500k. We assemble consortiums of local businesses to win as a unified team.', 
                  aha: 'Too small to bid alone? Not anymore. We build the pipeline for prime contractors.',
                  color: 'var(--blue)' 
                },
                { 
                  icon: FileText, 
                  title: 'Bid Readiness Score', 
                  desc: 'XGBoost classifier scores your compliance readiness (0-100) and highlights exactly what documents you\'re missing.', 
                  aha: 'Know exactly why you might lose before you even submit. Fix the gaps first.',
                  color: 'var(--purple)' 
                },
                { 
                  icon: Users2, 
                  title: 'Consortium Network', 
                  desc: 'Gain exclusive access to a secure network of Lafourche businesses ready to partner and bid on large-scale infrastructure.', 
                  aha: 'Collaboration is the new competition. Win together, grow together.',
                  color: 'var(--orange)' 
                },
                { 
                  icon: Video, 
                  title: 'Strategic Mentorship', 
                  desc: 'Join live sessions with SBA and APEX Accelerator partners to refine your bid strategy and pricing models.', 
                  aha: 'Expert guidance is no longer a luxury. It\'s a direct route to federal funding.',
                  color: 'var(--red)' 
                },
              ].map((f, i) => (
                <div key={i} className="card hover:border-[var(--green)] transition-all group flex flex-col">
                  <div className="w-14 h-14 rounded-2xl mb-6 flex items-center justify-center transition-transform group-hover:scale-110" style={{ backgroundColor: `${f.color}15`, color: f.color }}>
                    <f.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                  <p className="text-[var(--text2)] text-sm leading-relaxed mb-4 flex-1">{f.desc}</p>
                  <div className="pt-4 border-t border-[var(--border)] italic text-[10px] text-[var(--green)] font-medium">
                    "Aha! Moment: {f.aha}"
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="py-20 px-6 border-t border-[var(--border)]">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="text-[10px] font-bold text-[var(--text3)] uppercase tracking-[0.2em]">Trusted by founders from</div>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale">
              {['SBA', 'MBDA', 'USDA', 'Goldman Sachs', 'QuickBooks'].map(brand => (
                <span key={brand} className="text-2xl font-display">{brand}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-[var(--border)] px-6 text-center">
          <div className="flex justify-center mb-4">
            <Logo size="sm" />
          </div>
          <div className="text-sm text-[var(--text3)]">© 2026 LBRI Initiative. Dedicated to Lafourche Parish Recovery.</div>
        </footer>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-slate-50 pb-20">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-white/88 backdrop-blur-md">
          <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => setIsMobileNavOpen((open) => !open)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--text2)] lg:hidden"
                aria-label="Toggle navigation"
              >
                {isMobileNavOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
              <Logo size="sm" />
            </div>

            <div className="hidden lg:flex items-center gap-2">
              {NAV_ITEMS.map((item) => (
                <NavTab
                  key={item.screen}
                  active={currentScreen === item.screen}
                  label={item.label}
                  icon={item.icon}
                  onClick={() => setCurrentScreen(item.screen)}
                />
              ))}
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="text-right hidden md:block">
                <div className="text-sm font-bold">{profile.businessName}</div>
                <div className="text-[10px] text-[var(--text3)] uppercase tracking-widest font-bold">MBE Certified</div>
              </div>
              <button
                onClick={logOut}
                className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white bg-slate-200 shadow-sm transition-transform hover:scale-[1.02]"
              >
                <img
                  src={getProfilePhoto(profile.founderName)}
                  alt={profile.founderName}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </button>
            </div>
          </div>
        </nav>

        <AnimatePresence>
          {isMobileNavOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-x-0 top-[68px] z-40 bg-black/15 px-4 pb-4 pt-3 lg:hidden"
              onClick={() => setIsMobileNavOpen(false)}
            >
              <div
                className="mx-auto max-w-[1440px] rounded-[20px] border border-[var(--border)] bg-white p-3 shadow-[var(--shadow-lg)]"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="grid grid-cols-1 gap-2">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = currentScreen === item.screen;

                    return (
                      <button
                        key={item.screen}
                        onClick={() => setCurrentScreen(item.screen)}
                        className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-colors ${
                          active
                            ? 'bg-[var(--green)] text-white'
                            : 'bg-[var(--bg)] text-[var(--text2)] hover:bg-[var(--bg2)]'
                        }`}
                      >
                        <Icon size={18} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <main className="px-4 pt-[92px] sm:px-6 sm:pt-[100px] lg:px-8">
        <AnimatePresence mode="wait">
          {currentScreen === 'onboarding' && (
            <motion.div 
              key="onboarding"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-[880px] mx-auto space-y-12"
            >
              <div className="flex justify-center gap-3">
                {[1, 2, 3].map(step => (
                  <div 
                    key={step} 
                    className={`h-2 rounded-full transition-all duration-300 ${onboardingStep === step ? 'w-12 bg-[var(--green)]' : onboardingStep > step ? 'w-4 bg-[var(--green-mid)]' : 'w-4 bg-[var(--border)]'}`}
                  ></div>
                ))}
              </div>

              {onboardingStep === 1 && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-8"
                >
                  <div className="text-center space-y-2">
                    <h2 className="text-3xl font-display">Tell us about your business</h2>
                    <p className="text-[var(--text2)]">We'll use this to match you with the best funding opportunities.</p>
                  </div>
                  <div className="card grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[var(--text3)] uppercase">Founder Name</label>
                      <input 
                        value={profile.founderName}
                        onChange={(e) => setProfile({...profile, founderName: e.target.value})}
                        className="w-full p-3 border border-[var(--border)] rounded-xl focus:border-[var(--green)] outline-none" 
                        placeholder="Sarah Bennett"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[var(--text3)] uppercase">Business Name</label>
                      <input 
                        value={profile.businessName}
                        onChange={(e) => setProfile({...profile, businessName: e.target.value})}
                        className="w-full p-3 border border-[var(--border)] rounded-xl focus:border-[var(--green)] outline-none" 
                        placeholder="Soleil Bakehouse LLC"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[var(--text3)] uppercase">Business Type</label>
                      <select 
                        value={profile.businessType}
                        onChange={(e) => setProfile({...profile, businessType: e.target.value})}
                        className="w-full p-3 border border-[var(--border)] rounded-xl focus:border-[var(--green)] outline-none bg-white"
                      >
                        <option>Food & Beverage, LLC Single Member</option>
                        <option>Technology, C-Corp</option>
                        <option>Retail, Sole Proprietorship</option>
                        <option>Manufacturing, LLC</option>
                        <option>Healthcare, Professional Corp</option>
                        <option>Non-Profit, 501(c)(3)</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[var(--text3)] uppercase">EIN (Tax ID)</label>
                      <input 
                        value={profile.ein}
                        onChange={(e) => setProfile({...profile, ein: e.target.value})}
                        className="w-full p-3 border border-[var(--border)] rounded-xl focus:border-[var(--green)] outline-none" 
                        placeholder="XX-XXXXXXX"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[var(--text3)] uppercase">Annual Revenue (2024)</label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text3)]" size={16} />
                        <input 
                          type="number"
                          value={profile.revenue}
                          onChange={(e) => setProfile({...profile, revenue: parseInt(e.target.value) || 0})}
                          className="w-full p-3 pl-10 border border-[var(--border)] rounded-xl focus:border-[var(--green)] outline-none" 
                          placeholder="842000"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[var(--text3)] uppercase">Employee Count</label>
                      <input 
                        type="number"
                        value={profile.employees}
                        onChange={(e) => setProfile({...profile, employees: parseInt(e.target.value) || 0})}
                        className="w-full p-3 border border-[var(--border)] rounded-xl focus:border-[var(--green)] outline-none" 
                        placeholder="12"
                      />
                    </div>
                    <div className="space-y-1 md:col-span-2">
                      <label className="text-xs font-bold text-[var(--text3)] uppercase">Business Location</label>
                      <input 
                        value={profile.location}
                        onChange={(e) => setProfile({...profile, location: e.target.value})}
                        className="w-full p-3 border border-[var(--border)] rounded-xl focus:border-[var(--green)] outline-none" 
                        placeholder="Baton Rouge, Louisiana"
                      />
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <button onClick={() => setOnboardingStep(2)} className="btn-primary px-12">Next: Connect Apps →</button>
                  </div>
                </motion.div>
              )}

              {onboardingStep === 2 && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-8"
                >
                  <div className="text-center space-y-2">
                    <h2 className="text-3xl font-display">Connect Your Business Stack</h2>
                    <p className="text-[var(--text2)]">LBRI syncs with your tools to auto-fill applications and verify your data.</p>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="relative">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text3)]" size={18} />
                      <input 
                        className="w-full pl-12 pr-4 py-4 bg-white border border-[var(--border)] rounded-2xl focus:border-[var(--green)] outline-none shadow-sm"
                        placeholder="Search for an app (e.g. QuickBooks, Salesforce, Stripe...)"
                      />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {BUSINESS_APPS.map((app) => (
                        <button 
                          key={app.id}
                          onClick={() => setProfile({
                            ...profile, 
                            integrations: { ...profile.integrations, [app.id as keyof typeof profile.integrations]: !profile.integrations[app.id as keyof typeof profile.integrations] }
                          })}
                          className={`p-4 border rounded-2xl flex flex-col items-center gap-3 transition-all ${profile.integrations[app.id as keyof typeof profile.integrations] ? 'border-[var(--green)] bg-[var(--green-light)]' : 'border-[var(--border)] hover:border-[var(--green-mid)] bg-white'}`}
                        >
                          <div className={`w-10 h-10 ${app.color} rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-sm`}>
                            {app.icon}
                          </div>
                          <div className="text-center">
                            <div className="font-bold text-xs">{app.name}</div>
                            <div className="text-[8px] text-[var(--text3)] uppercase tracking-widest">{app.category}</div>
                          </div>
                          {profile.integrations[app.id as keyof typeof profile.integrations] ? (
                            <div className="text-[8px] font-bold text-[var(--green)] uppercase tracking-widest flex items-center gap-1">
                              <Check size={8} /> Connected
                            </div>
                          ) : (
                            <div className="text-[8px] font-bold text-[var(--text3)] uppercase tracking-widest">Connect</div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col justify-center gap-4 sm:flex-row">
                    <button onClick={() => setOnboardingStep(1)} className="btn-secondary w-full px-8 sm:w-auto">Back</button>
                    <button onClick={() => setOnboardingStep(3)} className="btn-primary w-full px-12 sm:w-auto">Next: Documents →</button>
                  </div>
                </motion.div>
              )}

              {onboardingStep === 3 && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-8"
                >
                  <div className="text-center space-y-2">
                    <h2 className="text-3xl font-display">Upload Key Documents</h2>
                    <p className="text-[var(--text2)]">Store your certifications and business plans in our secure vault.</p>
                  </div>

                  <div className="space-y-4">
                    <div 
                      onClick={handleUpload}
                      className="space-y-2 rounded-2xl border-2 border-dashed border-[var(--border)] p-8 text-center transition-colors hover:bg-[var(--bg2)] cursor-pointer sm:p-12"
                    >
                      <div className="w-12 h-12 bg-[var(--bg2)] rounded-full flex items-center justify-center mx-auto text-[var(--text3)]">
                        <Upload size={24} />
                      </div>
                      <div className="font-bold">Click to upload business documents</div>
                      <div className="text-[var(--text3)] text-sm">PDF, JPG, or PNG (Max 10MB)</div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {uploadedDocs.map((doc, i) => (
                        <div key={i} className="bg-white border border-[var(--border)] rounded-xl p-4 flex items-center justify-between shadow-sm">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[var(--bg2)] rounded-lg flex items-center justify-center text-xl">📄</div>
                            <div>
                              <div className="font-bold text-sm">{doc.name}</div>
                              <div className="text-[var(--text3)] text-[10px]">{doc.size}</div>
                            </div>
                          </div>
                          <Check className="text-[var(--green)]" size={18} />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col justify-center gap-4 sm:flex-row">
                    <button onClick={() => setOnboardingStep(2)} className="btn-secondary w-full px-8 sm:w-auto">Back</button>
                    <button onClick={() => setCurrentScreen('dashboard')} className="btn-primary w-full px-12 font-display text-lg sm:w-auto">Start Matching RFPs →</button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {currentScreen === 'dashboard' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-[1080px] space-y-3"
            >
              <div className="rounded-[22px] border border-[var(--border)] bg-[radial-gradient(circle_at_top_right,rgba(20,184,166,0.1),transparent_24%),linear-gradient(180deg,#ffffff_0%,#f9fbff_100%)] p-3 sm:p-4 shadow-sm">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="inline-flex items-center gap-2 rounded-full border border-[var(--green-mid)] bg-[var(--green-light)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--green)]">
                        <Sparkles size={12} />
                        {RFPS.length} live opportunities
                      </div>
                      <div className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-600">
                        {dashboardPreviewRfps.length} priority matches
                      </div>
                    </div>
                    <h1 className="text-[1.55rem] font-display leading-none sm:text-[1.85rem]">Welcome back, {profile.founderName}</h1>
                    <p className="max-w-2xl text-[13px] text-[var(--text2)]">
                      Compact board first. Full movement stays in the tracker.
                    </p>
                  </div>
                  <div className="flex w-full flex-col gap-2 sm:flex-row sm:flex-wrap lg:w-auto lg:justify-end">
                    <button onClick={() => setIsSupportOpen(true)} className="btn-secondary flex w-full items-center justify-center gap-2 rounded-full px-3.5 py-2 text-sm sm:w-auto">
                      <HelpCircle size={15} /> Support
                    </button>
                    <button className="btn-secondary flex w-full items-center justify-center gap-2 rounded-full px-3.5 py-2 text-sm sm:w-auto">
                      <Plus size={15} /> Add Document
                    </button>
                    <button onClick={() => setCurrentScreen('tracker')} className="btn-primary flex w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-sm sm:w-auto">
                      Track Pipeline <ArrowRight size={15} />
                    </button>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
                  <div className="rounded-[16px] bg-[linear-gradient(135deg,#119b61_0%,#5fd0a0_100%)] p-2.5 text-white shadow-sm">
                    <div className="text-[9px] font-bold uppercase tracking-[0.18em] opacity-80">Pipeline</div>
                    <div className="mt-1 text-lg font-display sm:text-xl">{formatCompactCurrency(totalMatchedValue)}</div>
                    <div className="text-[10px] opacity-90">All open opportunities</div>
                  </div>
                  <div className="rounded-[16px] border border-[#dbeafe] bg-[linear-gradient(135deg,#eff6ff_0%,#ffffff_100%)] p-2.5">
                    <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#2563eb]/70">Bid Ready</div>
                    <div className="mt-1 text-lg font-display text-[#2563eb] sm:text-xl">{bidReadyCount}</div>
                    <div className="text-[10px] text-[var(--text2)]">{highFitMatches} at 90%+ fit</div>
                  </div>
                  <div className="rounded-[16px] border border-[#ede9fe] bg-[linear-gradient(135deg,#f7f3ff_0%,#ffffff_100%)] p-2.5">
                    <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#7c3aed]/70">Compliance</div>
                    <div className="mt-1 text-lg font-display text-[#7c3aed] sm:text-xl">92%</div>
                    <div className="text-[10px] text-[var(--text2)]">Above parish benchmark</div>
                  </div>
                  <div className="rounded-[16px] border border-[#fef3c7] bg-[linear-gradient(135deg,#fffbeb_0%,#ffffff_100%)] p-2.5">
                    <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#b45309]/70">Consortium</div>
                    <div className="mt-1 text-lg font-display text-[#b45309] sm:text-xl">{consortiumLeadCount}</div>
                    <div className="text-[10px] text-[var(--text2)]">High-value team leads</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-[22px] border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#fbfdff_100%)] p-3.5 shadow-sm">
                <div className="mx-auto flex w-full flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
                  <div className="space-y-1">
                    <h2 className="text-xl font-display">Top RFP Matches</h2>
                    <p className="text-[13px] text-[var(--text2)]">Equal-size square cards with shorter copy and faster scan paths.</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {DASHBOARD_FILTERS.map((filterOption) => {
                      const filterCount = filterOption === 'All'
                        ? RFPS.length
                        : RFPS.filter((rfp) => rfp.tags.includes(filterOption)).length;

                      return (
                        <button
                          key={filterOption}
                          onClick={() => setDashboardFilter(filterOption)}
                          className={`flex items-center gap-2 rounded-full px-3 py-2 text-xs font-bold transition-colors ${
                            dashboardFilter === filterOption
                              ? 'bg-[var(--green)] text-white shadow-sm'
                              : 'border border-[var(--border)] bg-white text-[var(--text2)] hover:bg-[var(--bg2)]'
                          }`}
                        >
                          <span>{filterOption}</span>
                          <span className={`rounded-full px-2 py-0.5 text-[10px] ${dashboardFilter === filterOption ? 'bg-white/20 text-white' : 'bg-[var(--bg)] text-[var(--text3)]'}`}>
                            {filterCount}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mx-auto mt-3 grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {dashboardPreviewRfps.map((grant) => {
                    const visual = RFP_VISUALS[grant.id] || {
                      image: FALLBACK_CARD_IMAGE,
                      accent: '#0f172a',
                      eyebrow: 'Opportunity',
                      note: 'Active procurement',
                      imagePosition: 'center',
                    };
                    const matchVariant = grant.match >= 80 ? 'green' : grant.match >= 50 ? 'yellow' : 'red';

                    return (
                      <button
                        type="button"
                        key={grant.id}
                        onClick={() => openRfpDetail(grant)}
                        className="group aspect-square overflow-hidden rounded-[18px] border border-slate-200 bg-white text-left shadow-[0_12px_28px_rgba(15,23,42,0.08)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_16px_30px_rgba(15,23,42,0.12)]"
                      >
                        <div className="flex h-full flex-col">
                          <div
                            className="relative h-[116px] overflow-hidden"
                          >
                            <img
                              src={visual.image}
                              alt=""
                              aria-hidden="true"
                              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                              style={{ objectPosition: visual.imagePosition || 'center' }}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              onError={(event) => {
                                const img = event.currentTarget;
                                if (img.src !== FALLBACK_CARD_IMAGE) {
                                  img.src = FALLBACK_CARD_IMAGE;
                                  return;
                                }
                                img.style.display = 'none';
                              }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/72 via-slate-900/22 to-transparent"></div>
                            <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-white/10 to-transparent"></div>

                            <div className="relative z-10 flex h-full flex-col justify-between p-3">
                              <div className="flex items-start justify-between gap-2">
                                <div className="inline-flex rounded-full border border-white/25 bg-slate-900/24 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                                    {visual.eyebrow}
                                </div>
                                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold shadow-sm ${
                                  matchVariant === 'green'
                                    ? 'bg-white text-emerald-700'
                                    : matchVariant === 'yellow'
                                      ? 'bg-white text-amber-700'
                                    : 'bg-white text-rose-700'
                                }`}>
                                  {grant.match}%
                                </span>
                              </div>
                              <div>
                                <p className="text-[8px] font-medium uppercase tracking-[0.18em] text-white/75">{visual.note}</p>
                                <p className="mt-1 truncate pr-8 text-[9px] font-bold uppercase tracking-[0.18em] text-white">{shortenText(grant.org, 28)}</p>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-1 flex-col gap-2 p-3">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="min-h-[2.8rem] line-clamp-2 text-[13px] font-bold leading-tight text-slate-900 group-hover:text-slate-700">
                                {shortenText(grant.name, 46)}
                              </h3>
                              <span
                                className="shrink-0 rounded-full px-2 py-0.5 text-[7px] font-bold uppercase tracking-[0.16em]"
                                style={{ color: visual.accent, backgroundColor: `${visual.accent}14` }}
                              >
                                {grant.tags[0]}
                              </span>
                            </div>

                            <div className="grid grid-cols-2 gap-2 rounded-[14px] bg-slate-50 px-2 py-2">
                              <div className="rounded-xl bg-white/80 px-2 py-1.5">
                                <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-slate-400">Amount</p>
                                <p className="mt-0.5 text-[11px] font-bold tabular-nums text-slate-900">{grant.amount}</p>
                              </div>
                              <div className="rounded-xl bg-white/80 px-2 py-1.5">
                                <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-slate-400">Deadline</p>
                                <p className="mt-0.5 text-[11px] font-bold tabular-nums text-slate-900">{formatDeadline(grant.deadline)}</p>
                              </div>
                            </div>

                            <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-2">
                              <div className="min-w-0">
                                <p className="truncate text-[9px] font-medium text-slate-500">
                                  {grant.tags.slice(0, 2).join(' • ')}
                                </p>
                              </div>
                              <span className="flex shrink-0 items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1 text-[10px] font-bold" style={{ color: visual.accent }}>
                                Open <ArrowRight size={11} />
                              </span>
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
                </div>

                <div className="mx-auto grid w-full grid-cols-1 gap-2.5 md:grid-cols-3">
                  <div className="rounded-[18px] border border-slate-200 bg-[linear-gradient(135deg,#f0fdf4_0%,#ffffff_100%)] p-3.5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#119b61]/70">Compliance Pulse</p>
                        <h3 className="mt-1 text-sm font-display">Ready to submit faster</h3>
                      </div>
                      <Activity size={16} className="text-[#119b61]" />
                    </div>
                    <div className="mt-3 flex items-end justify-between gap-3">
                      <div>
                        <div className="text-xl font-display text-slate-900">64%</div>
                        <p className="text-[10px] text-[var(--text2)]">$2.5M annual goal already secured</p>
                      </div>
                      <div className="rounded-full bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#119b61] shadow-sm">
                        +24% velocity
                      </div>
                    </div>
                    <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white shadow-inner">
                      <div className="h-full rounded-full bg-[linear-gradient(90deg,#119b61_0%,#62d3a3_100%)]" style={{ width: '64%' }}></div>
                    </div>
                  </div>

                  <div className="rounded-[18px] border border-slate-200 bg-[linear-gradient(135deg,#f8fafc_0%,#ffffff_100%)] p-3.5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500">Deadline Radar</p>
                        <h3 className="mt-1 text-sm font-display">Next moves</h3>
                      </div>
                      <Clock size={16} className="text-slate-400" />
                    </div>
                    <div className="mt-3 space-y-2">
                      {upcomingDeadlines.slice(0, 2).map((grant) => (
                        <button
                          key={grant.id}
                          type="button"
                          onClick={() => openRfpDetail(grant)}
                          className="flex w-full items-center justify-between gap-3 rounded-2xl bg-slate-50 px-3 py-2 text-left transition-colors hover:bg-slate-100"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-[12px] font-semibold text-slate-900">{grant.name}</p>
                            <p className="text-[9px] uppercase tracking-[0.16em] text-slate-400">{grant.org}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-[11px] font-bold text-slate-900">{formatDeadline(grant.deadline)}</p>
                            <p className="text-[9px] text-slate-500">{grant.amount}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[18px] border border-slate-200 bg-[linear-gradient(135deg,#eff6ff_0%,#ffffff_100%)] p-3.5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#2563eb]/70">Teaming Window</p>
                        <h3 className="mt-1 text-sm font-display">Partner-ready now</h3>
                      </div>
                      <Users2 size={16} className="text-[#2563eb]" />
                    </div>
                    <div className="mt-3 flex -space-x-2">
                      {['🏗️', '🚢', '🔧', '📦'].map((icon) => (
                        <div key={icon} className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-white text-xs shadow-sm">
                          {icon}
                        </div>
                      ))}
                      <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#dbeafe] text-[9px] font-bold text-[#2563eb]">
                        +28
                      </div>
                    </div>
                    <div className="mt-3 space-y-2">
                      {partnershipOpportunities.slice(0, 2).map((grant) => (
                        <button
                          key={grant.id}
                          type="button"
                          onClick={() => openRfpDetail(grant)}
                          className="flex w-full items-center justify-between gap-2 rounded-2xl bg-white px-3 py-2 text-left shadow-sm transition-colors hover:bg-slate-50"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-[12px] font-semibold text-slate-900">{grant.name}</p>
                            <p className="text-[9px] uppercase tracking-[0.16em] text-slate-400">{grant.amount}</p>
                          </div>
                          <Badge variant="blue" className="px-2 py-0.5 text-[9px]">{grant.match}% fit</Badge>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mx-auto flex w-full flex-col gap-3 rounded-[18px] border border-slate-200 bg-white p-3.5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {hiddenDashboardCount > 0 ? `${hiddenDashboardCount} more opportunities are waiting in the full pipeline.` : 'This filter is fully visible on the board.'}
                    </p>
                    <p className="text-xs text-[var(--text2)]">Open the tracker for stage-by-stage movement, deadlines, and partner follow-up.</p>
                  </div>
                  <button
                    onClick={() => setCurrentScreen('tracker')}
                    className="flex items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-slate-600 transition-colors hover:bg-slate-50"
                  >
                    View All {filteredRfps.length} Matches <ChevronDown size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {currentScreen === 'rfp_detail' && selectedRfp && selectedRfpVisual && (
            <motion.div
              key="rfp_detail"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mx-auto max-w-[1180px] space-y-6 pb-12"
            >
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setCurrentScreen('dashboard')}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-slate-600 transition-colors hover:bg-slate-50"
                >
                  <ChevronLeft size={14} /> Back to Matches
                </button>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">RFP Detail</p>
              </div>

              <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
                <div className="relative min-h-[320px] overflow-hidden">
                  <img
                    src={selectedRfpVisual.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: selectedRfpVisual.imagePosition || 'center' }}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(event) => {
                      const img = event.currentTarget;
                      if (img.src !== FALLBACK_CARD_IMAGE) {
                        img.src = FALLBACK_CARD_IMAGE;
                        return;
                      }
                      img.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/82 via-slate-900/58 to-slate-900/30"></div>
                  <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                        {selectedRfpVisual.eyebrow}
                      </span>
                      <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: selectedRfpVisual.accent }}>
                        {selectedRfp.match}% match
                      </span>
                      <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/85 backdrop-blur-sm">
                        {selectedRfp.tags.join(' • ')}
                      </span>
                    </div>

                    <div className="max-w-3xl space-y-4">
                      <div className="space-y-2">
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">{selectedRfp.org}</p>
                        <h1 className="text-3xl font-display leading-tight text-white sm:text-4xl">
                          {selectedRfp.name}
                        </h1>
                        <p className="max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                          {selectedRfp.description}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
                          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/65">Contract Value</p>
                          <p className="mt-1 text-xl font-bold text-white">{selectedRfp.amount}</p>
                        </div>
                        <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
                          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/65">Deadline</p>
                          <p className="mt-1 text-xl font-bold text-white">{selectedRfp.deadline}</p>
                        </div>
                        <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
                          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/65">Recommended Path</p>
                          <p className="mt-1 text-xl font-bold text-white">{selectedRfp.match >= 80 ? 'Team Bid' : 'Readiness Review'}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.7fr)_360px]">
                <div className="space-y-6">
                  <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="space-y-3">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Opportunity Summary</p>
                      <h2 className="text-2xl font-display text-slate-900">What this RFP is asking for</h2>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {selectedRfp.description} This opportunity is being tracked under <span className="font-semibold text-slate-900">{selectedRfp.tags.join(' / ')}</span> and is currently one of your higher-priority matches based on contract value, local fit, and readiness alignment.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Why It Fits</p>
                      <ul className="mt-4 space-y-3 text-sm text-slate-600">
                        <li className="flex gap-3">
                          <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-500" />
                          <span>Strong alignment with your current operating profile in {profile.location} and your marine/infrastructure positioning.</span>
                        </li>
                        <li className="flex gap-3">
                          <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-500" />
                          <span>{selectedRfp.match}% match score indicates above-average fit for scope, timing, and qualification readiness.</span>
                        </li>
                        <li className="flex gap-3">
                          <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-500" />
                          <span>{parseCurrency(selectedRfp.amount) >= 1000000 ? 'High-value contract with room for teaming leverage and staged execution.' : 'Manageable contract size suitable for a focused submission plan.'}</span>
                        </li>
                      </ul>
                    </div>

                    <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Immediate Next Steps</p>
                      <div className="mt-4 space-y-3">
                        {[
                          `Review the scope package from ${selectedRfp.org}.`,
                          `Validate documents needed before ${selectedRfp.deadline}.`,
                          selectedRfp.match >= 80 ? 'Open teaming strategy and assign partner roles.' : 'Run readiness review and close qualification gaps.',
                        ].map((step, index) => (
                          <div key={step} className="flex gap-3 rounded-2xl bg-slate-50 px-4 py-3">
                            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-bold text-slate-500 shadow-sm">
                              {index + 1}
                            </div>
                            <p className="text-sm text-slate-600">{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Action Path</p>
                    <div className="mt-4 space-y-3">
                      <button
                        type="button"
                        onClick={() => setCurrentScreen(selectedRfp.match >= 80 ? 'fractional_rfp' : 'bid_readiness')}
                        className="btn-primary flex w-full items-center justify-center gap-2 rounded-xl py-3"
                      >
                        {selectedRfp.match >= 80 ? 'Open Fractional RFP Strategy' : 'Open Bid Readiness Plan'}
                        <ArrowRight size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setCurrentScreen('tracker')}
                        className="btn-secondary flex w-full items-center justify-center gap-2 rounded-xl py-3"
                      >
                        Track In Pipeline
                      </button>
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Key Facts</p>
                    <div className="mt-4 space-y-4">
                      {[
                        ['Agency', selectedRfp.org],
                        ['Categories', selectedRfp.tags.join(' • ')],
                        ['Match Score', `${selectedRfp.match}%`],
                        ['Visual Theme', selectedRfpVisual.note],
                      ].map(([label, value]) => (
                        <div key={label} className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3 last:border-b-0 last:pb-0">
                          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">{label}</span>
                          <span className="text-right text-sm font-semibold text-slate-700">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentScreen === 'fractional_rfp' && (
            <motion.div 
              key="fractional_rfp"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mx-auto max-w-[1280px] space-y-8 px-4 pb-12 sm:px-6"
            >
              {/* 1. Page Header */}
              <div className="space-y-1">
                <h1 className="text-3xl font-display tracking-tight text-slate-900">Fractional RFP — Consortium Bidding</h1>
                <p className="text-slate-500 text-sm max-w-2xl">
                  For contracts above $500,000 where no single business qualifies alone. Your business is part of a coordinated team bid.
                </p>
              </div>

              {/* 2. Top Contract Banner */}
              <div className="bg-slate-900 rounded-3xl p-8 relative overflow-hidden text-white shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 -mr-32 -mt-32 rounded-full blur-3xl opacity-50" />
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                       <span className="bg-amber-400 text-slate-900 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-lg shadow-amber-400/20">
                         <div className="w-1.5 h-1.5 bg-slate-900 rounded-full animate-pulse" />
                         Consortium forming · 6 of 8 slots filled
                       </span>
                    </div>
                    <h2 className="text-4xl font-display">FEMA Coastal Resilience Infrastructure Program</h2>
                    <div className="flex flex-wrap items-center gap-6 text-slate-400 text-sm">
                      <div className="flex items-center gap-2">
                        <DollarSign size={16} className="text-emerald-400" />
                        <span className="font-bold text-white">$2.4M total contract</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Globe size={16} />
                        <span>SAM.gov</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={16} />
                        <span>Deadline: May 30, 2026</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield size={16} />
                        <span>Federal / Small Business Required</span>
                      </div>
                    </div>
                  </div>
                  <button className="btn-primary bg-white text-slate-900 hover:bg-slate-100 flex items-center gap-2 px-8 py-4 border-none">
                    View Team Charter <ChevronDown size={18} />
                  </button>
                </div>
              </div>

              {/* 3. Main Content Area */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
                {/* LEFT COLUMN: "Your Scope" Card */}
                <div className="space-y-6">
                  <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-8">
                    <div className="space-y-4">
                      <div>
                        <div className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-1">Your Scope</div>
                        <h3 className="text-2xl font-display text-slate-900">Bayou Marine Fabrication LLC</h3>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">STRUCTURAL FABRICATION & MARINE INSTALLATION</p>
                      </div>
                      
                      <div className="py-4 border-y border-slate-100">
                        <div className="text-4xl font-bold text-slate-900">$380,000</div>
                        <p className="text-xs text-slate-500 mt-1">of the $2.4M total contract</p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="space-y-3">
                        <div className="flex justify-between items-end">
                          <span className="text-xs font-bold text-slate-600">Scope readiness</span>
                          <span className="text-sm font-bold text-slate-900">67%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '67%' }}
                            className="h-full bg-emerald-500"
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        {[
                          { label: 'Fabrication certifications', status: 'done' },
                          { label: 'Equipment availability statement', status: 'done' },
                          { label: 'Subcontractor agreement', status: 'pending' },
                        ].map((item, i) => (
                          <div key={i} className="flex items-start gap-3">
                            {item.status === 'done' ? (
                              <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white">
                                <Check size={12} />
                              </div>
                            ) : (
                              <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-white">
                                <AlertCircle size={12} />
                              </div>
                            )}
                            <div className="flex min-w-0 flex-wrap items-center gap-2">
                              <span className={`text-sm ${item.status === 'pending' ? 'font-medium text-slate-900' : 'text-slate-600'}`}>
                                {item.label}
                              </span>
                              {item.status === 'pending' && (
                                <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700">
                                  Pending signature
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 overflow-hidden rounded-full border border-white shadow-sm">
                          <img
                            src={getProfilePhoto('Thibodaux Construction LLC')}
                            alt="Thibodaux Construction LLC"
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Prime Contractor</p>
                          <p className="text-sm font-bold text-slate-900">Thibodaux Construction LLC</p>
                          <p className="text-[11px] text-slate-500">(985) 447-0012</p>
                        </div>
                      </div>
                    </div>

                    <button className="btn-primary w-full py-4 text-base flex items-center justify-center gap-2">
                       Sign My Subcontractor Agreement
                    </button>
                  </div>
                </div>

                {/* RIGHT COLUMN: "Full Consortium" Table/List */}
                <div className="space-y-6">
                  <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
                    <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="text-xl font-display text-slate-900">Full Consortium</h3>
                      <span className="text-xs font-bold text-slate-500">8-business team · $2.4M total contract value</span>
                    </div>

                    <div className="space-y-4">
                      {[
                        { name: 'Bayou Marine Fabrication LLC', scope: 'Fabrication & installation', value: '$380K', readiness: '67%', status: 'Active', isMe: true },
                        { name: 'Thibodaux Construction LLC', scope: 'Site prep & foundation', value: '$310K', readiness: '92%', status: 'Confirmed', isMe: false },
                        { name: 'Gulf Coast Electric LLC', scope: 'Electrical & controls', value: '$290K', readiness: '85%', status: 'Confirmed', isMe: false },
                        { name: 'Lafourche Logistics Corp', scope: 'Transport & placement', value: '$260K', readiness: '100%', status: 'Confirmed', isMe: false },
                        { name: 'Offshore Supply Partners', scope: 'Materials procurement', value: '$150K', readiness: '100%', status: 'Confirmed', isMe: false },
                        { name: 'South Delta Safety LLC', scope: 'OSHA & site security', value: '$120K', readiness: '100%', status: 'Confirmed', isMe: false },
                        { name: '[Open Slot]', scope: 'Drainage engineering', value: '$300K', readiness: '0%', status: 'Recruiting', isOpen: true },
                        { name: '[Open Slot]', scope: 'Environmental compliance', value: '$300K', readiness: '0%', status: 'Recruiting', isOpen: true },
                      ].map((biz, i) => {
                        const rowTone = biz.isMe
                          ? 'bg-blue-50 border-blue-100 shadow-sm'
                          : biz.isOpen
                            ? 'border-dashed border-slate-200 bg-slate-50/50'
                            : i % 2 === 0
                              ? 'border-slate-100 bg-slate-50/60 hover:bg-slate-50'
                              : 'border-slate-100 bg-white hover:bg-slate-50';

                        return (
                          <div 
                            key={i} 
                            className={`grid grid-cols-1 gap-3 rounded-2xl border p-4 transition-colors md:grid-cols-[minmax(0,1.65fr)_110px_160px_104px] md:items-center ${rowTone}`}
                          >
                            <div className="flex min-w-0 items-center gap-4">
                              {biz.isOpen ? (
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-slate-300 bg-white text-xs font-bold text-slate-400">
                                  ?
                                </div>
                              ) : (
                                <div className={`h-10 w-10 shrink-0 overflow-hidden rounded-full border shadow-sm ${biz.isMe ? 'border-blue-200' : 'border-white'}`}>
                                  <img
                                    src={getProfilePhoto(biz.name)}
                                    alt={biz.name}
                                    className="h-full w-full object-cover"
                                    loading="lazy"
                                  />
                                </div>
                              )}
                              <div className="min-w-0">
                                <p className={`truncate text-sm font-bold ${biz.isMe ? 'text-blue-900' : biz.isOpen ? 'font-medium text-slate-500' : 'text-slate-900'}`}>
                                  {biz.name} {biz.isMe && '(YOU)'}
                                </p>
                                <p className="text-[11px] text-slate-500">{biz.scope}</p>
                              </div>
                            </div>

                            <div className="rounded-xl bg-white/80 px-3 py-2 md:bg-transparent md:px-0 md:py-0 md:text-right">
                              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Scope Value</p>
                              <p className={`mt-1 text-xs font-bold tabular-nums ${biz.isOpen ? 'text-slate-500' : 'text-slate-900'}`}>{biz.value}</p>
                            </div>

                            <div className="rounded-xl bg-white/80 px-3 py-2 md:bg-transparent md:px-0 md:py-0">
                              <div className="mb-1 flex items-center justify-between text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">
                                <span>Readiness</span>
                                <span>{biz.readiness}</span>
                              </div>
                              <div className={`h-1.5 overflow-hidden rounded-full ${biz.isOpen ? 'border border-dashed border-slate-300 bg-slate-200/80' : 'bg-slate-100'}`}>
                                {!biz.isOpen && (
                                  <div className="h-full bg-emerald-500" style={{ width: biz.readiness }}></div>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center md:justify-end">
                              {biz.status === 'Active' ? (
                                <span className="rounded-full border border-blue-200 bg-blue-100 px-2.5 py-1 text-[10px] font-bold text-blue-700">Active</span>
                              ) : biz.status === 'Confirmed' ? (
                                <span className="rounded-full border border-emerald-200 bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-700">Confirmed</span>
                              ) : (
                                <span className="rounded-full border border-amber-200 bg-amber-100 px-2.5 py-1 text-[10px] font-bold text-amber-700">Recruiting</span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentScreen === 'bid_readiness' && (
            <motion.div 
              key="bid_readiness"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mx-auto max-w-[1320px] space-y-6 px-4 pb-12 sm:px-6"
            >
              {/* 1. Page Header */}
              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <h1 className="text-3xl font-display tracking-tight text-slate-900">Bid Readiness & Compliance</h1>
                  <p className="text-slate-500 text-base max-w-2xl">
                    Track federal requirements and connect with APEX advisors for supported submission.
                  </p>
                </div>
              </div>

              {/* 2. Top Overview Banner */}
              <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
                <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex flex-1 items-center gap-6">
                    <div className="relative w-24 h-24 flex-shrink-0">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="48" cy="48" r="42" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-100" />
                        <motion.circle 
                          cx="48" cy="48" r="42" stroke="currentColor" strokeWidth="8" fill="transparent" 
                          strokeDasharray="263.89" 
                          initial={{ strokeDashoffset: 263.89 }}
                          animate={{ strokeDashoffset: 263.89 * (1 - 0.72) }}
                          className="text-emerald-500" 
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-bold text-slate-900">72</span>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">/ 100</span>
                      </div>
                    </div>
                    <div className="min-w-0 space-y-1">
                       <h3 className="text-xl font-display text-slate-900">{profile.businessName}</h3>
                       <p className="text-sm font-medium text-slate-500">Readiness Score</p>
                       <div className="flex flex-wrap gap-2 pt-1">
                         <Badge variant="blue" className="text-[10px] py-1 px-3">HUBZone Active</Badge>
                         <Badge variant="purple" className="text-[10px] py-1 px-3">MBE Verified</Badge>
                       </div>
                    </div>
                  </div>

                  <div className="grid w-full gap-3 sm:grid-cols-3 lg:w-auto lg:min-w-[420px]">
                    {[
                      { label: 'Roadblocks', val: '2', color: 'text-amber-600', bg: 'bg-amber-50' },
                      { label: 'Bids Unlocked', val: '3', color: 'text-blue-600', bg: 'bg-blue-50' },
                      { label: 'Deadline', val: '14 Days', color: 'text-slate-900', bg: 'bg-slate-50' },
                    ].map((s, i) => (
                      <div key={i} className={`${s.bg} rounded-2xl border border-white/50 p-4 text-center shadow-sm space-y-1`}>
                        <div className={`text-xl font-bold ${s.color}`}>{s.val}</div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3. Support Actions */}
              <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="flex min-h-[260px] flex-col rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">Advisor Access</p>
                    <h3 className="text-xl font-display text-slate-900">Schedule 1-on-1</h3>
                    <p className="text-sm font-medium tracking-tight text-slate-500">Direct access to APEX specialists for bid reviews.</p>
                  </div>

                  <div className="mt-5 space-y-3">
                    {[
                      { name: 'Marcus Rivera', role: 'Senior APEX Specialist' },
                      { name: 'Sarah Baker', role: 'Technical Bid Advisor' }
                    ].map((adv, i) => (
                      <div key={i} className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:bg-slate-100">
                        <div className="h-11 w-11 overflow-hidden rounded-xl border border-white shadow-sm">
                          <img
                            src={getProfilePhoto(adv.name)}
                            alt={adv.name}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 transition-colors group-hover:text-blue-600">{adv.name}</p>
                          <p className="text-[11px] font-medium tracking-tight text-slate-400">{adv.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button className="mt-auto w-full rounded-xl bg-slate-900 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-sm transition-colors hover:bg-slate-800">
                    Book Audit Sync
                  </button>
                </div>

                <div className="relative flex min-h-[260px] flex-col overflow-hidden rounded-[24px] bg-slate-900 p-6 text-white shadow-xl">
                  <div className="absolute top-0 right-0 h-32 w-32 -mr-16 -mt-16 rounded-full bg-emerald-500/10 blur-3xl" />
                  <div className="relative z-10 space-y-2">
                    <div className="mb-2 flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-red-400">Live Mentorship</span>
                    </div>
                    <h3 className="text-xl font-display">Live App Review</h3>
                    <p className="text-sm leading-snug text-slate-400">Review FEMA contractor agreements with a specialized expert live in the terminal.</p>
                  </div>
                  <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Next session</p>
                    <p className="mt-1 text-sm font-semibold text-white">Tomorrow · 10:30 AM CT</p>
                  </div>
                  <button className="relative z-10 mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-lg transition-colors hover:bg-emerald-600">
                    <Video size={16} /> Join Session
                  </button>
                </div>

                <div className="relative flex min-h-[260px] flex-col overflow-hidden rounded-[24px] bg-blue-600 p-6 text-white shadow-xl">
                  <div className="absolute bottom-0 right-0 h-32 w-32 -mr-16 -mb-16 rounded-full bg-white/5 blur-3xl" />
                  <div className="relative z-10 space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-100">Legal Review</p>
                    <h3 className="text-xl font-display tracking-tight">Teaming Agreement Clinic</h3>
                    <p className="text-sm leading-snug text-blue-100/90">
                      Get expert assistance with Fractional RFP teaming and legal bid review for shared contracts.
                    </p>
                  </div>
                  <div className="mt-5 rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-100/80">Clinic format</p>
                    <p className="mt-1 text-sm font-semibold text-white">30-minute document walkthrough</p>
                  </div>
                  <button className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-white py-4 text-xs font-bold uppercase tracking-widest text-blue-600 shadow-lg transition-colors hover:bg-blue-50">
                     <Shield size={16} /> Join Legal Clinic
                  </button>
                </div>
              </section>

              {/* 4. Execution Plan */}
              <section className="space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-display text-slate-900">30-Day Execution Plan</h3>
                    <p className="text-sm font-medium tracking-tight text-slate-500">Critical actions to unlock higher-tier federal contracts.</p>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-amber-100 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-600">
                    <Clock size={14} /> 12h Total Work
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {[
                    { 
                      priority: 'Priority 1', 
                      task: 'CAGE Code Reactivation', 
                      time: '45 mins', 
                      desc: 'Annual renewal pending. Required for all disbursements and payment processing.',
                      action: 'Start SBA Application',
                      color: 'red',
                      icon: AlertCircle
                    },
                    { 
                      priority: 'Priority 2', 
                      task: 'Update Capability Statement', 
                      time: '2-3 hours', 
                      desc: 'Must include technical specifications of dredging fleet and past performance references.',
                      action: 'Open Statement Builder',
                      color: 'blue',
                      icon: FileText
                    },
                    { 
                      priority: 'Priority 3', 
                      task: 'Safety Audit (OSHA 30)', 
                      time: '8 hours', 
                      desc: 'Standard requirement for all parish and marine fabrication subcontracts.',
                      action: 'Begin Compliance Audit',
                      color: 'blue',
                      icon: Shield
                    }
                  ].map((item, i) => (
                    <div key={i} className="rounded-[24px] border border-slate-200 bg-white px-5 py-5 shadow-sm transition-shadow hover:shadow-md md:px-6 md:py-6">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_260px] md:items-center">
                        <div className="flex min-w-0 items-center gap-4 text-slate-900">
                          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.color === 'red' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                            <item.icon size={24} />
                          </div>
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-3">
                              <span className={`text-[10px] font-bold uppercase tracking-widest ${item.color === 'red' ? 'text-red-600' : 'text-blue-600'}`}>
                                {item.priority}
                              </span>
                              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{item.time}</span>
                            </div>
                            <h4 className="text-lg font-bold">{item.task}</h4>
                            <p className="line-clamp-2 text-sm text-slate-500">{item.desc}</p>
                          </div>
                        </div>
                        <button className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-900 bg-slate-900 px-6 text-xs font-bold text-white shadow-sm transition-colors hover:bg-slate-800">
                          {item.action} <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. Compliance Tokens */}
              <section className="space-y-4 rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="space-y-1">
                  <h3 className="text-xl font-display text-slate-900">Verified Compliance Tokens</h3>
                  <p className="text-sm text-slate-500">Synchronized credentials that judges and advisors can scan quickly.</p>
                </div>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {[
                    { title: 'SAM.gov', desc: '8XY45 Active' },
                    { title: 'LaPAC', desc: 'ID Verified' },
                    { title: 'MBE Cert', desc: 'Auto-synced' },
                    { title: 'HUBZone', desc: 'Census Tract-22' }
                  ].map((item, i) => (
                    <div key={i} className="flex min-h-[148px] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 p-4 text-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
                        <CheckCircle2 size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold leading-tight text-slate-700">{item.title}</p>
                        <p className="mt-1 text-xs font-medium text-slate-400">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {currentScreen === 'tracker' && (
            <motion.div 
              key="tracker"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-[1240px] mx-auto px-4 md:px-0 space-y-8 pb-12"
            >
              {/* Action Bar */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-1">
                  <h1 className="text-3xl font-display tracking-tight text-slate-900">Contract Pipeline</h1>
                  <p className="text-slate-500 text-sm">Track your progress from discovery to award.</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                  <button className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
                    <Filter size={16} />
                    Filter
                  </button>
                  <button className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors shadow-sm">
                    <Plus size={16} />
                    Add Custom Opportunity
                  </button>
                </div>
              </div>

              {/* Kanban Board */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
                {trackerColumns.map((column) => (
                  <div key={column.id} className="bg-slate-100/50 rounded-2xl p-3 border border-slate-200/50 min-w-[280px] lg:min-w-[300px] space-y-4">
                    {/* Column Header */}
                    <div className="flex items-center justify-between px-2 pt-1 pb-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-wider">
                        <div className={`w-2 h-2 rounded-full ${column.dotColor}`} />
                        {column.title}
                      </div>
                      <span className="bg-white border border-slate-200 px-2 py-0.5 rounded-full text-[10px] font-bold text-slate-400 shadow-sm">
                        {column.cards.length}
                      </span>
                    </div>

                    {/* Cards Container */}
                    <div className="space-y-3">
                      {column.cards.map((card, idx) => (
                        <button
                          type="button"
                          key={idx} 
                          onClick={() => openRfpDetail(card.rfp)}
                          className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                        >
                          <div className="space-y-3">
                            <div>
                              <h4 className="font-bold text-sm text-slate-800 leading-tight group-hover:text-emerald-600 transition-colors">
                                {card.rfp.name}
                              </h4>
                              <p className="text-[10px] text-slate-400 font-medium uppercase mt-1">
                                {card.rfp.org}
                              </p>
                            </div>

                            <div className="text-lg font-semibold text-emerald-600 tabular-nums">
                              {card.rfp.amount}
                            </div>

                            {card.compliance !== undefined && (
                              <div className="space-y-1.5">
                                <div className="flex justify-between items-center text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
                                  <span>Compliance</span>
                                  <span className="text-slate-600">{card.compliance}%</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                  <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${card.compliance}%` }}
                                    className="h-full bg-emerald-500" 
                                  />
                                </div>
                              </div>
                            )}

                            {card.status && (
                              <div>
                                <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[8px] font-bold border ${card.statusColor}`}>
                                  {card.hasCheck && <Check size={10} strokeWidth={3} />}
                                  {card.status}
                                </span>
                              </div>
                            )}

                            <div className="pt-3 border-t border-slate-50 flex items-center gap-1.5">
                               <Calendar size={12} className="text-slate-300" />
                               <span className="text-[10px] font-medium text-slate-400">{card.footer}</span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-display">Peer Mentor Network</h2>
                    <p className="text-[10px] text-[var(--text3)] font-bold uppercase tracking-[0.15em] opacity-60">Verified Regional Business Advisors</p>
                  </div>
                  <button className="text-[var(--green)] font-bold text-sm hover:underline">View All Conversations →</button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-4">
                    {[
                      { user: 'Anonymous Peer #42', role: 'Mentor', text: 'Tip: For USACE dredging subcontracts, focus heavily on your local equipment proximity. Mobilization costs are what kill profit margins in these bids.', likes: 124, replies: 12, time: '2h ago', avatar: '🏗️', badge: 'Mentor' },
                      { user: 'Anonymous Peer #18', role: 'Mentor', text: 'Just reactivated my SAM.gov CAGE code. If you are stuck on the validation screen, use the "Entity Administrator" role — the default user role is currently buggy.', likes: 24, replies: 8, time: '2h ago', avatar: '🥇', badge: 'Mentor' },
                      { user: 'LBRI AI Advisor', role: 'Advisor', text: 'Tip: The CPRA bulkhead grant deadline was just extended. Make sure your HUBZone certification is current in your profile.', likes: 89, replies: 3, time: '1d ago', avatar: '🤖' },
                      { user: 'Anonymous Peer #07', role: 'Contributor', text: 'For the Port Fourchon safety contracts, they require specific OSHA 30 certifications for all site supervisors. Check your team docs before bidding.', likes: 45, replies: 12, time: '1d ago', avatar: '⚓', badge: 'Top Contributor' },
                    ].map((post, i) => (
                      <div key={i} className="card hover:border-[var(--green-mid)] transition-colors group">
                        <div className="flex gap-4">
                          <div className="w-12 h-12 bg-[var(--bg2)] rounded-2xl flex items-center justify-center font-bold text-[var(--text3)] overflow-hidden shadow-sm">
                            {post.avatar === '🤖' ? '🤖' : <div className="text-xl">{post.avatar}</div>}
                          </div>
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-sm">{post.user}</span>
                                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-widest ${post.role === 'Advisor' ? 'bg-[var(--purple-light)] text-[var(--purple)] border border-[var(--purple)]' : post.role === 'Mentor' ? 'bg-[var(--green-light)] text-[var(--green)] border border-[var(--green-mid)]' : 'bg-[var(--bg2)] text-[var(--text3)] border border-[var(--border)]'}`}>
                                  {post.role}
                                </span>
                                {post.badge && (
                                  <span className="text-[9px] font-bold text-[var(--yellow)] bg-[var(--yellow-light)] px-1.5 py-0.5 rounded border border-[var(--yellow)] uppercase tracking-widest flex items-center gap-1">
                                    <Award size={10} /> {post.badge}
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] text-[var(--text3)]">{post.time}</span>
                            </div>
                            <p className="text-sm text-[var(--text2)] leading-relaxed">{post.text}</p>
                            <div className="flex gap-6 pt-3 border-t border-[var(--bg2)] mt-4">
                              <button className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--text3)] hover:text-[var(--red)] transition-colors">
                                <Heart size={14} className="group-hover:scale-110 transition-transform" /> {post.likes}
                              </button>
                              <button className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--text3)] hover:text-[var(--blue)] transition-colors">
                                <MessageSquare size={14} /> {post.replies}
                              </button>
                              <button className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--text3)] hover:text-[var(--green)] transition-colors">
                                <Share2 size={14} /> Share
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-6">
                    <div className="card space-y-4">
                      <h3 className="font-bold text-sm uppercase tracking-widest text-[var(--text3)]">Top Advisors</h3>
                      <div className="space-y-4">
                        {[
                          { name: 'Sarah B.', grants: 3, points: 1240, icon: Users2, mentor: true },
                          { name: 'David K.', grants: 1, points: 890, icon: UserCircle, mentor: true },
                          { name: 'Maria L.', grants: 2, points: 750, icon: UserCircle, mentor: false },
                        ].map((u, i) => (
                          <div key={i} className="flex items-center justify-between p-2 hover:bg-[var(--bg2)] rounded-xl transition-colors cursor-pointer">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 bg-[var(--bg2)] rounded-full flex items-center justify-center text-slate-400 overflow-hidden shadow-sm border border-[var(--border)]">
                                <u.icon size={20} />
                              </div>
                              <div>
                                <div className="text-[11px] font-bold flex items-center gap-1">
                                  {u.name}
                                  {u.mentor && <Award size={10} className="text-[var(--yellow)]" />}
                                </div>
                                <div className="text-[9px] text-[var(--text3)]">{u.points} pts</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-[9px] font-bold text-[var(--green)]">{u.grants} Bids Won</div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <button className="w-full py-2 border border-[var(--border)] rounded-xl text-xs font-bold hover:bg-[var(--bg2)] transition-colors">View Directory</button>
                    </div>
                    <div className="card bg-[var(--green)] text-white border-none">
                      <h3 className="font-bold text-lg mb-2">Advise Your Peers</h3>
                      <p className="text-xs opacity-90 leading-relaxed mb-4">Share your winning bid strategy and earn LBRI credits to use for your next consulting session.</p>
                      <button className="w-full py-2 bg-white text-[var(--green)] rounded-xl text-xs font-bold hover:bg-opacity-90 transition-all">Apply to Advise</button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating Chatbot */}
      <div className="fixed bottom-4 right-4 z-[200] sm:bottom-6 sm:right-6">
        <AnimatePresence>
          {isChatOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="absolute bottom-16 right-0 flex max-h-[70vh] w-[min(22rem,calc(100vw-1rem))] flex-col overflow-hidden rounded-[18px] border border-[var(--border)] bg-white shadow-[var(--shadow-lg)] sm:bottom-20 sm:w-[360px]"
            >
              <div className="bg-[var(--green)] p-4 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl">✦</div>
                  <div>
                    <div className="font-bold text-sm">LBRI AI Advisor</div>
                    <div className="text-[10px] opacity-80">RFP analysis & compliance expert</div>
                  </div>
                </div>
                <button onClick={() => setIsChatOpen(false)}><X size={20} /></button>
              </div>
              <div className="h-[300px] overflow-y-auto bg-[var(--bg)] p-4 space-y-4 sm:h-[320px]">
                <div className="flex gap-2">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-xs shadow-sm">🤖</div>
                  <div className="bg-white border border-[var(--border)] rounded-tr-xl rounded-br-xl rounded-bl-xl p-3 text-xs leading-relaxed max-w-[85%]">
                    Hi! I'm your LBRI AI Advisor. Ask me anything about SAM.gov, regional RFP matches, or bid compliance. 👋
                  </div>
                </div>
                {chatHistory.map((msg, i) => (
                  <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs shadow-sm ${msg.role === 'user' ? 'bg-[var(--green)] text-white' : 'bg-white'}`}>
                      {msg.role === 'user' ? '👤' : '🤖'}
                    </div>
                    <div className={`p-3 text-xs leading-relaxed max-w-[85%] ${msg.role === 'user' ? 'bg-[var(--green)] text-white rounded-tl-xl rounded-bl-xl rounded-br-xl' : 'bg-white border border-[var(--border)] rounded-tr-xl rounded-br-xl rounded-bl-xl'}`}>
                      <div className="markdown-body">
                        <Markdown>{msg.text}</Markdown>
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  const input = (e.target as any).message;
                  sendMessage(input.value);
                  input.value = '';
                }}
                className="p-3 border-t border-[var(--border)] flex gap-2"
              >
                <input name="message" placeholder="Ask about eligibility..." className="flex-1 bg-[var(--bg2)] border-none rounded-full px-4 py-2 text-xs focus:ring-1 focus:ring-[var(--green)] outline-none" />
                <button type="submit" className="w-8 h-8 bg-[var(--green)] text-white rounded-full flex items-center justify-center shadow-sm">
                  <ArrowRight size={16} />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
        <button 
          onClick={() => setIsChatOpen((open) => !open)}
          className="z-[201] flex h-12 w-12 items-center justify-center rounded-full bg-[var(--green)] text-2xl text-white shadow-[0_8px_24px_rgba(26,158,94,0.4)] transition-transform hover:scale-[1.03] sm:h-14 sm:w-14"
        >
          {isChatOpen ? <X size={24} /> : '🤖'}
        </button>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {activeModal === 'suggest' && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[300] flex items-center justify-center p-6" onClick={() => setActiveModal(null)}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[18px] p-8 max-w-[500px] w-full shadow-2xl space-y-6"
              onClick={e => e.stopPropagation()}
            >
              <h3 className="text-2xl font-display">💡 Reactivating your CAGE Code</h3>
              <p className="text-sm text-[var(--text2)] leading-relaxed">
                Your CAGE code is essential for all federal contracts. SAM.gov requires annual renewal even if your EIN remains the same.
              </p>
              <div className="space-y-3">
                {[
                  'Log in to SAM.gov → Select "Entity Management"',
                  'Verify Point of Contact (POC) email — must be current founder',
                  'Confirm NAICS 336611 (Shipbuilding) for Lafourche ops',
                  'Submit for validation — LBRI auto-monitors status'
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 border border-[var(--border)] rounded-xl">
                    <div className="w-8 h-8 bg-[var(--blue-light)] text-[var(--blue)] rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">{i + 1}</div>
                    <span className="text-xs font-medium">{step}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => setActiveModal(null)} className="btn-secondary w-full">Start Reactivation</button>
            </motion.div>
          </div>
        )}

        {activeModal === 'winner' && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[300] flex items-center justify-center p-6" onClick={() => setActiveModal(null)}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[18px] p-8 max-w-[500px] w-full shadow-2xl space-y-6"
              onClick={e => e.stopPropagation()}
            >
              <h3 className="text-2xl font-display">🏗️ Connect with a Regional Peer</h3>
              <p className="text-sm text-[var(--text2)]">These verified Lafourche businesses have recently won federal or state subcontracts. Ask them how they handled SAM.gov validation.</p>
              <div className="space-y-3">
                {[
                  { name: 'Marcus Rivera', biz: 'Bayou Steel Works, Golden Meadow LA', won: 'Won $400K USACE Subcontract · 2024' },
                  { name: 'Priya Sharma', biz: 'Port Logistics LLC, Galliano LA', won: 'Won $1.2M Port Fourchon Contract · 2023' },
                  { name: 'Deja Morrison', biz: 'Fourchon Marine Services, Larose LA', won: 'Won $850K Parish Infrastructure · 2024' },
                ].map((winner, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 border border-[var(--border)] rounded-xl hover:border-[var(--green)] hover:bg-[var(--green-light)] cursor-pointer transition-all group">
                    <div className="h-12 w-12 overflow-hidden rounded-full border border-white shadow-sm">
                      <img
                        src={getProfilePhoto(winner.name)}
                        alt={winner.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm">{winner.name}</span>
                        <Badge variant="blue">Verified Advisor</Badge>
                      </div>
                      <div className="text-[10px] text-[var(--text2)] mb-1">{winner.biz}</div>
                      <div className="text-[10px] font-bold text-[var(--green)]">{winner.won}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => setActiveModal(null)} className="btn-secondary w-full">Close</button>
            </motion.div>
          </div>
        )}

        {isDemoMode && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[500] flex items-center justify-center p-6 overflow-hidden">
            <button 
              onClick={() => setIsDemoMode(false)}
              className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
            >
              <X size={32} />
            </button>

            <div className="flex flex-col lg:flex-row gap-12 items-center max-w-6xl w-full">
              {/* Feature Selector */}
              <div className="w-full lg:w-80 space-y-4">
                <h2 className="text-3xl font-display text-white mb-8">Slide Demos</h2>
                {demoFeatures.map((f, i) => (
                  <button
                    key={f.id}
                    onClick={() => {
                      setDemoStep(i);
                      setShowDemoRoadmap(false);
                    }}
                    className={`w-full p-4 rounded-2xl flex items-center gap-4 transition-all border ${demoStep === i ? 'bg-[var(--green)] border-[var(--green)] text-white shadow-lg shadow-[var(--green)]/20' : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'}`}
                  >
                    <f.icon size={20} />
                    <span className="font-bold text-sm">{f.title}</span>
                  </button>
                ))}
                <p className="pt-8 text-white/40 text-xs leading-relaxed">
                  Capture these mobile-sized views for your presentation slides. Each demo shows the "How it Works" flow.
                </p>
              </div>

              {/* Mobile Frame */}
              <div className="relative w-[375px] h-[812px] bg-white rounded-[60px] border-[8px] border-zinc-800 shadow-2xl overflow-hidden ring-4 ring-zinc-700">
                {/* Status Bar */}
                <div className="h-11 w-full bg-white flex items-center justify-between px-8 pt-4">
                  <span className="text-xs font-bold">9:41</span>
                  <div className="flex items-center gap-1.5">
                    <div className="w-4 h-2.5 border border-black rounded-sm"></div>
                    <div className="w-3 h-3 bg-black rounded-full"></div>
                  </div>
                </div>

                {/* Demo Content */}
                <div className="h-full overflow-hidden bg-[var(--bg)]">
                  <AnimatePresence mode="wait">
                    {demoStep === 0 && (
                      <motion.div 
                        key="demo-matching"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="p-6 space-y-6 h-full overflow-y-auto pb-20"
                      >
                        <div className="flex items-center justify-between">
                          <Logo size="sm" />
                          <div className="w-8 h-8 bg-zinc-100 rounded-full"></div>
                        </div>

                        {!showDemoRoadmap ? (
                          <div className="space-y-6">
                            <div className="space-y-4">
                              <div className="flex items-center justify-between">
                                <h3 className="text-xl font-display">Open RFP Match</h3>
                                <div className="text-[10px] font-bold text-[var(--green)] bg-[var(--green-light)] px-2 py-1 rounded border border-[var(--green-mid)]">Live Sync</div>
                              </div>
                              
                              {/* Match Breakdown Visualization */}
                              <div className="bg-zinc-50 rounded-2xl p-4 border border-zinc-100 space-y-3">
                                <div className="flex items-center justify-between text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                                  <span>Match Score Breakdown</span>
                                  <span className="text-[var(--green)]">94% Total</span>
                                </div>
                                <div className="space-y-2">
                                  {[
                                    { label: 'Location Eligibility', score: 100 },
                                    { label: 'Technical Alignment', score: 95 },
                                    { label: 'Past Performance', score: 88 },
                                    { label: 'HUBZone Status', score: 100 },
                                  ].map((item, i) => (
                                    <div key={i} className="space-y-1">
                                      <div className="flex justify-between text-[9px] font-medium">
                                        <span>{item.label}</span>
                                        <span>{item.score}%</span>
                                      </div>
                                      <div className="h-1 bg-zinc-200 rounded-full overflow-hidden">
                                        <div className="h-full bg-[var(--green)]" style={{ width: `${item.score}%` }} />
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <div className="space-y-3">
                              <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Top Recommendations</p>
                              
                              {/* High Match Card */}
                              <div className="card border-[var(--green)] shadow-xl bg-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-16 h-16 bg-[var(--green)] opacity-5 -mr-8 -mt-8 rounded-full" />
                                <div className="flex justify-between items-start mb-4">
                                  <Badge variant="green">94% Potential</Badge>
                                  <span className="text-xl font-display text-[var(--green)]">$2.4M</span>
                                </div>
                                <h4 className="font-bold text-sm mb-1">USACE Bayou Restoration</h4>
                                <p className="text-[10px] text-[var(--text3)] leading-relaxed">Instantly matched based on your Port Fourchon HQ and HUBZone certification status.</p>
                              </div>

                              {/* Low Match Card */}
                              <div 
                                onClick={() => setShowDemoRoadmap(true)}
                                className="card border-zinc-200 bg-zinc-50/50 opacity-80 cursor-pointer hover:border-[var(--green)] hover:opacity-100 transition-all group"
                              >
                                <div className="flex justify-between items-start mb-4">
                                  <Badge variant="red">32% Readiness</Badge>
                                  <span className="text-xl font-display text-zinc-400">$450,000</span>
                                </div>
                                <h4 className="font-bold text-sm mb-1">Navy SBIR: Coatings</h4>
                                <p className="text-[10px] text-[var(--text3)] leading-relaxed mb-3">Missing required FSC clearance and specialized R&D tax credits.</p>
                                <div className="flex items-center gap-1 text-[9px] font-bold text-[var(--green)] group-hover:translate-x-1 transition-transform">
                                  How to bid on this? <ArrowRight size={10} />
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                          >
                            <button 
                              onClick={() => setShowDemoRoadmap(false)}
                              className="flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-800 transition-colors"
                            >
                              <ChevronLeft size={16} /> Back to Matches
                            </button>

                            <div className="space-y-2">
                              <h3 className="text-xl font-display">Roadmap to 90%+</h3>
                              <p className="text-[10px] text-zinc-500">AI-generated path to qualify for the $450k Navy Contract.</p>
                            </div>

                            <div className="space-y-4">
                              {[
                                { 
                                  step: '01', 
                                  title: 'FSC Clearance', 
                                  desc: 'Initiate Facility Security Clearance for Port Fourchon zones. LBRI auto-drafts the justification doc.',
                                  impact: '+45% Score',
                                  status: 'Missing'
                                },
                                { 
                                  step: '02', 
                                  title: 'R&D Tax Credits', 
                                  desc: 'Verify 24 months of corrosion research expenses via local Paychex sync.',
                                  impact: '+15% Score',
                                  status: 'Incomplete'
                                },
                                { 
                                  step: '03', 
                                  title: 'Compliance Audit', 
                                  desc: 'Upload your latest safety certification (OSHA 30). This is a hard requirement for Port access.',
                                  impact: '+8% Score',
                                  status: 'Needs Polish'
                                },
                              ].map((item, i) => (
                                <div key={i} className="bg-white border border-zinc-100 rounded-2xl p-4 shadow-sm space-y-2 relative overflow-hidden">
                                  <div className="absolute top-0 right-0 bg-[var(--green-light)] text-[var(--green)] text-[8px] font-bold px-2 py-1 rounded-bl-xl">
                                    {item.impact}
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <span className="text-lg font-display text-zinc-200">{item.step}</span>
                                    <h4 className="font-bold text-xs">{item.title}</h4>
                                  </div>
                                  <p className="text-[10px] text-zinc-500 leading-relaxed">{item.desc}</p>
                                  <div className="flex items-center gap-1 text-[8px] font-bold text-zinc-400 uppercase tracking-widest">
                                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-300" /> {item.status}
                                  </div>
                                </div>
                              ))}
                            </div>

                            <button className="w-full btn-primary py-4 shadow-lg shadow-[var(--green)]/20">
                              Start Roadmap Tasks
                            </button>
                          </motion.div>
                        )}
                      </motion.div>
                    )}

                    {demoStep === 1 && (
                      <motion.div 
                        key="demo-drafting"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="p-6 space-y-6"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-[var(--green)] font-bold text-xs">
                            <Bot size={16} /> Fractional RFP Engine
                          </div>
                          <div className="flex gap-1">
                            <div className="w-5 h-5 bg-blue-50 rounded flex items-center justify-center border border-blue-100">
                              <span className="text-[8px] font-bold text-blue-400">CH</span>
                            </div>
                            <div className="w-5 h-5 bg-green-50 rounded flex items-center justify-center border border-green-100">
                              <span className="text-[8px] font-bold text-green-400">PX</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-100 border-dashed text-center">
                            <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1">AI Drafting Engine Active</p>
                            <p className="text-[10px] text-zinc-500">84% of fields auto-filled from Local Chamber & Paychex</p>
                          </div>

                          {[
                            { label: 'Legal Entity Name', val: 'Bayou Marine Fabrication LLC', src: 'Chamber' },
                            { label: 'Federal EIN', val: '83-2094571', src: 'Profile' },
                            { label: '2024 Capacity', val: '$842,000', src: 'Paychex' },
                            { label: 'Consortium Role', val: 'Primary Fabricator for Zone 4 Marsh Walls...', src: 'AI Generated' },
                          ].map((f, i) => (
                            <div key={i} className="space-y-1">
                              <div className="flex justify-between items-center">
                                <label className="text-[9px] font-bold text-zinc-400 uppercase">{f.label}</label>
                                <span className="text-[8px] font-bold text-[var(--green)] bg-[var(--green-light)] px-1 rounded uppercase tracking-tighter">{f.src}</span>
                              </div>
                              <div className="p-3 bg-white border border-zinc-200 rounded-xl text-xs font-medium flex items-center justify-between shadow-sm">
                                <span className="truncate pr-4">{f.val}</span>
                                <Sparkles size={12} className="text-[var(--green)] flex-shrink-0" />
                              </div>
                            </div>
                          ))}
                        </div>
                        <button className="w-full btn-primary py-4 shadow-lg shadow-[var(--green)]/20">
                          Review & Submit AI Draft
                        </button>
                      </motion.div>
                    )}

                    {demoStep === 2 && (
                      <motion.div 
                        key="demo-chatbot"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="h-full flex flex-col"
                      >
                        <div className="bg-[var(--green)] p-6 text-white pt-12">
                          <h3 className="font-display text-lg">LBRI AI Advisor</h3>
                          <p className="text-[10px] opacity-80">RFP analysis & compliance expert</p>
                        </div>
                        <div className="flex-1 p-4 space-y-6">
                          {/* Document Snippet */}
                          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-3 space-y-2 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-full bg-zinc-300" />
                            <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Grant Document Snippet</p>
                            <p className="text-[10px] text-zinc-600 leading-relaxed italic">
                              "...funding is provided as <span className="bg-yellow-100 font-bold text-zinc-900 px-1 rounded">non-dilutive capital</span> with a mandatory 1:1 matching requirement from liquid assets..."
                            </p>
                          </div>

                          <div className="space-y-4">
                            <div className="flex flex-col items-end gap-2">
                              <div className="bg-[var(--green)] text-white p-3 rounded-2xl rounded-tr-none text-[11px] max-w-[85%] shadow-sm">
                                What does "non-dilutive" mean for my equity?
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-xs shadow-sm border border-zinc-100">🤖</div>
                              <div className="bg-white border border-zinc-100 p-3 rounded-2xl rounded-tl-none text-[11px] max-w-[85%] shadow-sm leading-relaxed">
                                <p className="font-bold text-[var(--green)] mb-1">Plain English Translation:</p>
                                It means you keep 100% of your company. Unlike VC funding, you don't give up any shares or control for this grant money.
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 border-t border-zinc-100 bg-white">
                          <div className="h-10 bg-zinc-50 rounded-full border border-zinc-200 px-4 flex items-center text-zinc-400 text-xs">
                            Ask about any term in the document...
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {demoStep === 3 && (
                      <motion.div 
                        key="demo-connection"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="h-full flex flex-col"
                      >
                        <div className="bg-zinc-900 p-6 text-white pt-12">
                          <h3 className="font-display text-lg">Peer Mentor Network</h3>
                          <p className="text-[10px] opacity-60 uppercase tracking-widest">Lafourche Regional Consortium</p>
                        </div>
                        <div className="flex-1 p-4 space-y-4">
                          {/* Mentor Profile Card */}
                          <div className="bg-zinc-800 rounded-2xl p-4 text-white flex items-center gap-4 border border-white/10">
                            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-2xl">🏆</div>
                            <div className="space-y-1">
                              <p className="text-xs font-bold">Bayou Steel Advisor</p>
                              <div className="flex gap-2">
                                <span className="text-[8px] bg-white/10 px-1.5 py-0.5 rounded uppercase font-bold tracking-widest text-white/60">Federal Expert</span>
                                <span className="text-[8px] bg-white/10 px-1.5 py-0.5 rounded uppercase font-bold tracking-widest text-white/60">$2M+ Won</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-4 pt-4">
                            <div className="flex gap-2">
                              <div className="w-8 h-8 bg-zinc-100 rounded-full flex items-center justify-center text-xs shadow-sm">🏆</div>
                              <div className="bg-white border border-zinc-100 p-3 rounded-2xl rounded-tl-none text-[11px] max-w-[85%] shadow-sm leading-relaxed">
                                "The Port Fourchon commissioners are prioritizing 'Economic Recovery' metrics. Focus your capability statement on local job creation."
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <div className="bg-zinc-800 text-white p-3 rounded-2xl rounded-tr-none text-[11px] max-w-[85%] shadow-sm">
                                That's huge. I was focusing on the equipment. Thank you!
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 border-t border-zinc-100 bg-white">
                          <div className="h-10 bg-zinc-50 rounded-full border border-zinc-200 px-4 flex items-center text-zinc-400 text-xs">
                            Secure regional messaging active...
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {demoStep === 4 && (
                      <motion.div 
                        key="demo-mentorship"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="h-full flex flex-col bg-zinc-950"
                      >
                        {/* Live Video Header */}
                        <div className="relative aspect-video bg-zinc-900 overflow-hidden">
                          <img 
                            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
                            className="w-full h-full object-cover opacity-60"
                            alt="Live Mentor"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
                          <div className="absolute top-4 left-4 flex items-center gap-2">
                            <div className="bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 animate-pulse">
                              <div className="w-1 h-1 bg-white rounded-full" /> LIVE
                            </div>
                            <div className="bg-black/40 backdrop-blur-md text-white text-[8px] px-1.5 py-0.5 rounded flex items-center gap-1">
                              <Users size={8} /> 124 watching
                            </div>
                          </div>
                          <div className="absolute bottom-4 left-4 right-4">
                            <p className="text-white text-xs font-bold">Consortium Strategy for Small Fabricators</p>
                            <p className="text-white/60 text-[9px]">with Sarah Chen, Strategic Partner @ APEX Accelerator</p>
                          </div>
                        </div>

                        {/* Live Chat / Interaction */}
                        <div className="flex-1 p-4 space-y-4 overflow-hidden">
                          <div className="space-y-3">
                            {[
                              { user: 'Marcus T.', msg: 'Should we include letters of intent from customers?', time: '2m ago' },
                              { user: 'Sarah Chen', msg: 'Absolutely. LOIs are the strongest signal of commercial potential.', isMentor: true },
                              { user: 'Elena R.', msg: 'Is there a specific format for the budget justification?', time: 'Just now' },
                            ].map((chat, i) => (
                              <div key={i} className={`flex gap-2 ${chat.isMentor ? 'items-start' : 'items-center'}`}>
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${chat.isMentor ? 'bg-[var(--green)] text-white' : 'bg-zinc-800 text-zinc-400'}`}>
                                  {chat.isMentor ? 'SC' : chat.user[0]}
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2">
                                    <span className={`text-[9px] font-bold ${chat.isMentor ? 'text-[var(--green)]' : 'text-zinc-300'}`}>{chat.user}</span>
                                    {!chat.isMentor && <span className="text-[7px] text-zinc-500">{chat.time}</span>}
                                  </div>
                                  <p className={`text-[10px] ${chat.isMentor ? 'text-white font-medium' : 'text-zinc-400'}`}>{chat.msg}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Action Bar */}
                        <div className="p-4 bg-zinc-900/50 border-t border-white/5">
                          <div className="flex gap-2">
                            <div className="flex-1 h-9 bg-white/5 rounded-full border border-white/10 px-4 flex items-center text-white/40 text-[10px]">
                              Ask Sarah a question about the USACE RFP...
                            </div>
                            <button className="w-9 h-9 bg-[var(--green)] rounded-full flex items-center justify-center text-white shadow-lg shadow-[var(--green)]/20">
                              <Send size={14} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Home Indicator */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-zinc-800 rounded-full"></div>
              </div>
            </div>
          </div>
        )}

        {isSupportOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[300] flex items-center justify-center p-4 sm:p-6" onClick={() => setIsSupportOpen(false)}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-[500px] space-y-6 rounded-[18px] bg-white p-6 text-center shadow-2xl sm:p-8"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-16 h-16 bg-[var(--green-light)] text-[var(--green)] rounded-full flex items-center justify-center mx-auto">
                <HelpCircle size={32} />
              </div>
              <h3 className="text-2xl font-display">How can we help?</h3>
              <p className="text-sm text-[var(--text2)]">Our team of regional advisors is available to help you navigate the RFP and compliance process.</p>
              <div className="grid grid-cols-1 gap-3">
                <button onClick={() => { setIsSupportOpen(false); setIsChatOpen(true); }} className="btn-primary w-full flex items-center justify-center gap-2">
                  <Bot size={18} /> Chat with AI Advisor
                </button>
                <button className="btn-secondary w-full flex items-center justify-center gap-2">
                  <MessageSquare size={18} /> Message Human Support
                </button>
                <button className="btn-secondary w-full flex items-center justify-center gap-2">
                  <Globe size={18} /> Visit Help Center
                </button>
              </div>
              <button onClick={() => setIsSupportOpen(false)} className="text-[var(--text3)] text-xs font-bold hover:text-[var(--text)] transition-colors">Close</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
    </ErrorBoundary>
  );
}
