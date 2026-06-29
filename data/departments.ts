export interface Department {
  rank: number;
  name: string;
  region: string;
  champions: number;
  sales: number;
  margin: number;
  cash: number;
  points: number;
  trend: number;
  badge: 'diamond' | 'platinum' | 'gold' | 'silver';
}

export const departments: Department[] = [
  { rank: 1, name: 'Source to Pay', region: 'Global', champions: 22, sales: 78, margin: 64, cash: 82, points: 18420, trend: 6, badge: 'diamond' },
  { rank: 2, name: 'Finance', region: 'EMEA', champions: 19, sales: 72, margin: 70, cash: 74, points: 17110, trend: 4, badge: 'diamond' },
  { rank: 3, name: 'Order to Cash (O2C)', region: 'Global', champions: 17, sales: 68, margin: 58, cash: 88, points: 16240, trend: 5, badge: 'diamond' },
  { rank: 4, name: 'HR Services', region: 'Global', champions: 21, sales: 55, margin: 60, cash: 50, points: 15880, trend: 3, badge: 'platinum' },
  { rank: 5, name: 'Procurement Operations', region: 'EMEA', champions: 14, sales: 64, margin: 66, cash: 70, points: 14920, trend: 2, badge: 'platinum' },
  { rank: 6, name: 'Process Invoice (P2P)', region: 'APAC', champions: 16, sales: 52, margin: 71, cash: 79, points: 14310, trend: 7, badge: 'platinum' },
  { rank: 7, name: 'Logistics', region: 'Global', champions: 18, sales: 61, margin: 54, cash: 66, points: 13980, trend: 1, badge: 'platinum' },
  { rank: 8, name: 'Quality', region: 'EMEA', champions: 12, sales: 58, margin: 62, cash: 49, points: 13540, trend: 2, badge: 'platinum' },
  { rank: 9, name: 'Mobility', region: 'Global', champions: 9, sales: 49, margin: 55, cash: 60, points: 12880, trend: -1, badge: 'gold' },
  { rank: 10, name: 'Master Data', region: 'Global', champions: 13, sales: 47, margin: 58, cash: 64, points: 12410, trend: 3, badge: 'gold' },
  { rank: 11, name: 'Customer Service', region: 'LATAM', champions: 11, sales: 44, margin: 51, cash: 55, points: 11980, trend: 1, badge: 'gold' },
  { rank: 12, name: 'Legal & Compliance', region: 'Global', champions: 8, sales: 41, margin: 48, cash: 52, points: 11540, trend: -2, badge: 'gold' },
];
