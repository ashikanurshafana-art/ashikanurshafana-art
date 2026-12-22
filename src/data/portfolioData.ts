export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  type: string;
  period: string;
  status: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface CertificateItem {
  id: string;
  code: string;
  title: string;
  issuer: string;
  period: string;
  status: 'PLACEHOLDER // PENDING UPLOAD';
  category: string;
  description: string;
  metadata: {
    label: string;
    value: string;
  }[];
}

export interface SkillItem {
  name: string;
  category: SkillCategory;
  exploring?: boolean;
  code: string;
}

export type SkillCategory =
  | 'ALL'
  | 'DATA MANAGEMENT'
  | 'NETWORKING'
  | 'DIGITAL DESIGN'
  | 'OFFICE PRODUCTIVITY'
  | 'DEVELOPMENT TOOLS';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  status: 'PLACEHOLDER' | 'ACTIVE BUILD';
  shortDescription: string;
  fullDescription: string;
  tools: string[];
  deliverables: string[];
  accentPattern: 'grid' | 'topology' | 'vector' | 'terminal';
}

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-01',
    index: '01',
    role: 'Internship / Praktik Kerja Lapangan',
    organization: 'Notaris Desra Natasha',
    type: 'OFFICE & DIGITAL ADMINISTRATION',
    period: 'Juni – Desember 2024',
    status: 'COMPLETED',
    summary:
      'Praktik kerja lapangan di lingkungan kantor notaris dengan fokus pada administrasi dokumen, pengarsipan digital, serta pengelolaan data terstruktur.',
    highlights: [
      'Pengelolaan dan pengarsipan dokumen administrasi secara sistematis.',
      'Entri data, verifikasi kelengkapan berkas, dan penataan arsip digital.',
      'Koordinasi operasional harian menggunakan perangkat produktivitas perkantoran.',
    ],
    tags: ['Administration', 'Document Control', 'Data Entry', 'Office Suite'],
  },
  {
    id: 'exp-02',
    index: '02',
    role: 'Data Management Staff',
    organization: 'PPKD Jakarta Utara',
    type: 'COMPETENCY TRAINING',
    period: 'Juni – September 2025',
    status: 'COMPLETED',
    summary:
      'Pelatihan berbasis kompetensi untuk pengelolaan data, validasi, pembersihan data, serta pengolahan spreadsheet tingkat lanjut.',
    highlights: [
      'Penerapan formula Excel, VLOOKUP, dan Pivot Table untuk analisis data.',
      'Proses Data Cleaning, Data Validation, dan standardisasi format tabel.',
      'Pengenalan fundamental manajemen basis data dan pelaporan terstruktur.',
    ],
    tags: ['Data Cleaning', 'Data Validation', 'Excel', 'Pivot Table'],
  },
  {
    id: 'exp-03',
    index: '03',
    role: 'Cisco Networking Training',
    organization: 'Cisco Networking Program',
    type: 'NETWORKING INFRASTRUCTURE',
    period: 'Juli – Agustus 2026',
    status: 'COMPLETED',
    summary:
      'Pelatihan teknis jaringan komputer mencakup perancangan topologi, pengalamatan IP, segmentasi VLAN, dan simulasi routing.',
    highlights: [
      'Perancangan topologi jaringan menggunakan Cisco Packet Tracer.',
      'Konfigurasi IP Addressing, Subnetting, VLAN, dan dasar Routing.',
      'Analisis konektivitas dan troubleshooting jaringan skala laboratorium.',
    ],
    tags: ['Cisco Packet Tracer', 'Subnetting', 'VLAN', 'Routing'],
  },
];

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: 'cert-bnsp',
    code: 'ARC-CERT-01',
    title: 'Data Management Staff — BNSP',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    period: 'Juni – September 2025',
    status: 'PLACEHOLDER // PENDING UPLOAD',
    category: 'DATA MANAGEMENT',
    description:
      'Arsip sertifikat pelatihan kompetensi Data Management Staff. Dokumen fisik/digital asli akan diunggah ke dalam arsip ini.',
    metadata: [
      { label: 'PROGRAM', value: 'Data Management Staff' },
      { label: 'LEMBAGA', value: 'Pelatihan BNSP' },
      { label: 'PERIODE', value: 'Juni – September 2025' },
      { label: 'NO. KREDENSIAL', value: 'Pending Verification / Upload' },
    ],
  },
  {
    id: 'cert-cisco',
    code: 'ARC-CERT-02',
    title: 'Cisco Networking Training',
    issuer: 'Cisco Networking Training Program',
    period: 'Juli – Agustus 2026',
    status: 'PLACEHOLDER // PENDING UPLOAD',
    category: 'NETWORKING',
    description:
      'Arsip sertifikat pelatihan jaringan komputer Cisco. Dokumen resmi akan dilampirkan setelah proses unggah arsip selesai.',
    metadata: [
      { label: 'PROGRAM', value: 'Cisco Networking Training' },
      { label: 'FOKUS', value: 'Topology, Subnetting, VLAN, Routing' },
      { label: 'PERIODE', value: 'Juli – Agustus 2026' },
      { label: 'NO. KREDENSIAL', value: 'Pending Verification / Upload' },
    ],
  },
];

export const SKILLS_DATA: SkillItem[] = [
  // DATA MANAGEMENT
  { name: 'Data Entry', category: 'DATA MANAGEMENT', code: 'DM-01' },
  { name: 'Data Processing', category: 'DATA MANAGEMENT', code: 'DM-02' },
  { name: 'Data Validation', category: 'DATA MANAGEMENT', code: 'DM-03' },
  { name: 'Data Cleaning', category: 'DATA MANAGEMENT', code: 'DM-04' },
  { name: 'Database Management Fundamentals', category: 'DATA MANAGEMENT', code: 'DM-05' },
  { name: 'Excel Formulas', category: 'DATA MANAGEMENT', code: 'DM-06' },
  { name: 'VLOOKUP', category: 'DATA MANAGEMENT', code: 'DM-07' },
  { name: 'Pivot Table', category: 'DATA MANAGEMENT', code: 'DM-08' },

  // NETWORKING
  { name: 'Network Topology', category: 'NETWORKING', code: 'NW-01' },
  { name: 'IP Addressing', category: 'NETWORKING', code: 'NW-02' },
  { name: 'Subnetting', category: 'NETWORKING', code: 'NW-03' },
  { name: 'VLAN', category: 'NETWORKING', code: 'NW-04' },
  { name: 'Routing', category: 'NETWORKING', code: 'NW-05' },
  { name: 'Cisco Packet Tracer', category: 'NETWORKING', code: 'NW-06' },

  // DIGITAL DESIGN
  { name: 'Vector Illustration', category: 'DIGITAL DESIGN', code: 'DD-01' },
  { name: 'Graphic Design', category: 'DIGITAL DESIGN', code: 'DD-02' },
  { name: 'Layout Composition', category: 'DIGITAL DESIGN', code: 'DD-03' },
  { name: 'Adobe Illustrator', category: 'DIGITAL DESIGN', code: 'DD-04' },

  // OFFICE PRODUCTIVITY
  { name: 'Microsoft Excel', category: 'OFFICE PRODUCTIVITY', code: 'OP-01' },
  { name: 'Microsoft Word', category: 'OFFICE PRODUCTIVITY', code: 'OP-02' },
  { name: 'Microsoft PowerPoint', category: 'OFFICE PRODUCTIVITY', code: 'OP-03' },
  { name: 'Mozilla Thunderbird', category: 'OFFICE PRODUCTIVITY', code: 'OP-04' },

  // DEVELOPMENT TOOLS & PROGRAMMING
  { name: 'PHP', category: 'DEVELOPMENT TOOLS', code: 'DT-01' },
  { name: 'Laravel', category: 'DEVELOPMENT TOOLS', code: 'DT-02' },
  { name: 'Python', category: 'DEVELOPMENT TOOLS', code: 'DT-03' },
  { name: 'Java', category: 'DEVELOPMENT TOOLS', code: 'DT-04' },
  { name: 'Visual Studio Code', category: 'DEVELOPMENT TOOLS', exploring: true, code: 'DT-05' },
  { name: 'Antigravity', category: 'DEVELOPMENT TOOLS', exploring: true, code: 'DT-06' },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-01',
    index: 'PRJ-01',
    title: 'Data Management Project',
    category: 'DATA MANAGEMENT',
    status: 'PLACEHOLDER',
    shortDescription:
      'Slot arsip untuk studi kasus pengolahan, validasi, dan visualisasi data terstruktur menggunakan spreadsheet.',
    fullDescription:
      'Halaman ini disiapkan sebagai dokumentasi proyek pengelolaan data. Akan diisi dengan studi kasus nyata mengenai pembersihan data, validasi entri, dan penyusunan laporan berbasis Pivot Table.',
    tools: ['Microsoft Excel', 'VLOOKUP', 'Pivot Table', 'Data Validation'],
    deliverables: ['Structured Dataset', 'Validation Rules', 'Summary Report'],
    accentPattern: 'grid',
  },
  {
    id: 'proj-02',
    index: 'PRJ-02',
    title: 'Cisco Network Simulation',
    category: 'NETWORKING',
    status: 'PLACEHOLDER',
    shortDescription:
      'Slot arsip untuk simulasi topologi jaringan, pembagian subnetting, konfigurasi VLAN, dan routing.',
    fullDescription:
      'Dokumentasi laboratorium simulasi jaringan menggunakan Cisco Packet Tracer. Mencakup desain topologi, alokasi IP address, segmentasi VLAN, serta pengujian konektivitas antar-segmen.',
    tools: ['Cisco Packet Tracer', 'IP Addressing', 'VLAN', 'Routing'],
    deliverables: ['Topology Diagram (.pkt)', 'IP Allocation Table', 'Connectivity Test'],
    accentPattern: 'topology',
  },
  {
    id: 'proj-03',
    index: 'PRJ-03',
    title: 'Graphic Design Collection',
    category: 'DIGITAL DESIGN',
    status: 'PLACEHOLDER',
    shortDescription:
      'Slot arsip untuk karya ilustrasi vektor, komposisi tata letak, dan eksplorasi desain visual.',
    fullDescription:
      'Kumpulan eksplorasi desain grafis dan ilustrasi vektor yang dikerjakan menggunakan Adobe Illustrator. Menekankan presisi grid, hierarki tipografi, dan komposisi visual.',
    tools: ['Adobe Illustrator', 'Vector Illustration', 'Layout Composition'],
    deliverables: ['Vector Assets', 'Editorial Layouts', 'Visual Studies'],
    accentPattern: 'vector',
  },
  {
    id: 'proj-04',
    index: 'PRJ-04',
    title: 'Digital Portfolio Development',
    category: 'DEVELOPMENT',
    status: 'ACTIVE BUILD',
    shortDescription:
      'Pengembangan arsip portofolio digital interaktif dengan pendekatan Dark Engineering & 3D CSS.',
    fullDescription:
      'Proyek aktif pembangunan situs portofolio pribadi Ashika Nur Shafana menggunakan React, TypeScript, Tailwind CSS, dan Framer Motion dengan komponen kartu 3D interaktif.',
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Antigravity'],
    deliverables: ['Interactive 3D Card', 'Technical Archive UI', 'Responsive Web App'],
    accentPattern: 'terminal',
  },
];
