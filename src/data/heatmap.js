import { Activity, TrendingDown, TrendingUp } from 'lucide-react';

export const MOCK_HEATMAP_DATA = [
  { id: 'WA', name: 'Washington', status: 'stable',   variance: '+0.4%',  icon: Activity,     x: 10, y: 15 },
  { id: 'OR', name: 'Oregon',     status: 'volatile', variance: '-14.2%', icon: TrendingDown, x: 12, y: 40, detail: 'Severe oversupply in vapes and extracts. 14% price compression WoW.' },
  { id: 'CA', name: 'California', status: 'growth',   variance: '+8.1%',  icon: TrendingUp,   x: 15, y: 65, detail: 'Demand spike in Southern CA. Flower indexing $34 avg.' },
  { id: 'NV', name: 'Nevada',     status: 'stable',   variance: '+1.2%',  icon: Activity,     x: 25, y: 50 },
  { id: 'CO', name: 'Colorado',   status: 'volatile', variance: '-8.4%',  icon: TrendingDown, x: 38, y: 45, detail: 'Denver metro price war. Mid-tier flower seeing 8% margin compression.' },
  { id: 'IL', name: 'Illinois',   status: 'growth',   variance: '+6.5%',  icon: TrendingUp,   x: 60, y: 35, detail: 'Steady demand, low supply velocity. Prices trending upwards.' },
  { id: 'MI', name: 'Michigan',   status: 'volatile', variance: '-11.0%', icon: TrendingDown, x: 65, y: 25, detail: 'Massive influx of cultivation volume. Historic price drops.' },
  { id: 'NY', name: 'New York',   status: 'stable',   variance: '-0.8%',  icon: Activity,     x: 85, y: 30 },
  { id: 'MA', name: 'Massachusetts', status: 'stable', variance: '+1.1%', icon: Activity,     x: 92, y: 25 },
  { id: 'FL', name: 'Florida',    status: 'growth',   variance: '+12.4%', icon: TrendingUp,   x: 80, y: 80, detail: 'Medical expansion driving 12% increase in base pricing.' },
];
