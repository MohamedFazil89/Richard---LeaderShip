export interface Organisation {
  name: string;
  sector: string;
  priority: 'primary' | 'secondary';
  // [CONFIRM] Set to true ONLY after written permission is received from the organisation
  approved: boolean;
  logoPath?: string;
}

// Ordered per strategy: Grundfos, Philips, Fuji Electric, HDFC first; then the remaining 11.
// Section stays hidden while zero entries have approved: true.
export const organisations: Organisation[] = [
  { name: 'Grundfos', sector: 'Manufacturing & engineering', priority: 'primary', approved: false },
  { name: 'Philips', sector: 'Manufacturing & engineering', priority: 'primary', approved: false },
  { name: 'Fuji Electric', sector: 'Manufacturing & engineering', priority: 'primary', approved: false },
  { name: 'HDFC', sector: 'Financial services', priority: 'primary', approved: false },
  { name: 'XCMG', sector: 'Manufacturing & engineering', priority: 'secondary', approved: false },
  { name: 'Kanini', sector: 'Technology & business services', priority: 'secondary', approved: false },
  { name: 'Finsigma', sector: 'Financial services', priority: 'secondary', approved: false },
  { name: 'Sargun Financial Services', sector: 'Financial services', priority: 'secondary', approved: false },
  { name: 'Specsmakers', sector: 'Healthcare & eyewear', priority: 'secondary', approved: false },
  { name: 'Shadithya Hospital', sector: 'Healthcare & eyewear', priority: 'secondary', approved: false },
  { name: 'Touchmark Descience', sector: 'Healthcare & science', priority: 'secondary', approved: false },
  { name: 'Purple Pond', sector: 'Other', priority: 'secondary', approved: false },
  { name: 'Hatch Interio', sector: 'Other', priority: 'secondary', approved: false },
  { name: 'Netway Prints', sector: 'Technology & business services', priority: 'secondary', approved: false },
];
