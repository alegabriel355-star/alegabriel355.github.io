export interface Match {
  id: string;
  sport: "FÚTBOL" | "NBA" | "TENIS";
  teamA: string;
  teamB: string;
  league: string;
  probability: number;
  prediction: string;
  odds: number;
  status: "live" | "upcoming" | "finished";
  scoreA?: number;
  scoreB?: number;
  betAmount?: number;
  result?: "win" | "loss" | "pending";
}

export interface BetHistory {
  id: string;
  match: string;
  sport: string;
  amount: number;
  odds: number;
  prediction: string;
  result: "win" | "loss" | "pending";
  profit: number;
  date: string;
  confidence: number;
}

export interface UserProfile {
  name: string;
  email: string;
  balance: number;
  totalProfit: number;
  winRate: number;
  totalBets: number;
  memberSince: string;
  plan: string;
  autobotActive: boolean;
  riskMode: "conservador" | "agresivo" | "max_ganancia";
}

export const mockMatches: Match[] = [
  { id: "1", sport: "FÚTBOL", teamA: "Alianza Lima", teamB: "Universitario", league: "Liga 1 Perú", probability: 68, prediction: "Alianza Lima", odds: 1.85, status: "live", scoreA: 1, scoreB: 0, betAmount: 50 },
  { id: "2", sport: "FÚTBOL", teamA: "Sporting Cristal", teamB: "Melgar", league: "Liga 1 Perú", probability: 72, prediction: "Sporting Cristal", odds: 1.65, status: "live", scoreA: 2, scoreB: 1 },
  { id: "3", sport: "NBA", teamA: "LA Lakers", teamB: "Boston Celtics", league: "NBA Regular", probability: 55, prediction: "LA Lakers", odds: 2.10, status: "upcoming" },
  { id: "4", sport: "FÚTBOL", teamA: "Manchester City", teamB: "Liverpool", league: "Premier League", probability: 61, prediction: "Manchester City", odds: 1.90, status: "upcoming" },
  { id: "5", sport: "TENIS", teamA: "C. Alcaraz", teamB: "N. Djokovic", league: "ATP Masters", probability: 58, prediction: "C. Alcaraz", odds: 2.05, status: "live", scoreA: 2, scoreB: 1 },
  { id: "6", sport: "FÚTBOL", teamA: "Universitario", teamB: "Alianza Atlético", league: "Liga 1 Perú", probability: 78, prediction: "Universitario", odds: 1.45, status: "upcoming" },
  { id: "7", sport: "NBA", teamA: "Golden State", teamB: "Miami Heat", league: "NBA Regular", probability: 63, prediction: "Golden State", odds: 1.75, status: "live", scoreA: 98, scoreB: 91 },
  { id: "8", sport: "FÚTBOL", teamA: "Real Madrid", teamB: "Barcelona", league: "La Liga", probability: 52, prediction: "Real Madrid", odds: 2.20, status: "upcoming" },
];

export const mockBetHistory: BetHistory[] = [
  { id: "b1", match: "Alianza Lima vs Universitario", sport: "FÚTBOL", amount: 50, odds: 1.85, prediction: "Alianza Lima", result: "win", profit: 42.5, date: "2026-02-27", confidence: 88 },
  { id: "b2", match: "LA Lakers vs Celtics", sport: "NBA", amount: 30, odds: 2.10, prediction: "LA Lakers", result: "win", profit: 33, date: "2026-02-26", confidence: 72 },
  { id: "b3", match: "Man City vs Arsenal", sport: "FÚTBOL", amount: 40, odds: 1.75, prediction: "Man City", result: "loss", profit: -40, date: "2026-02-26", confidence: 65 },
  { id: "b4", match: "Djokovic vs Alcaraz", sport: "TENIS", amount: 25, odds: 2.05, prediction: "Alcaraz", result: "win", profit: 26.25, date: "2026-02-25", confidence: 58 },
  { id: "b5", match: "Sporting Cristal vs Melgar", sport: "FÚTBOL", amount: 35, odds: 1.65, prediction: "Cristal", result: "win", profit: 22.75, date: "2026-02-25", confidence: 74 },
  { id: "b6", match: "GSW vs Miami Heat", sport: "NBA", amount: 20, odds: 1.90, prediction: "GSW", result: "pending", profit: 0, date: "2026-02-27", confidence: 63 },
  { id: "b7", match: "Barcelona vs Atlético", sport: "FÚTBOL", amount: 45, odds: 1.70, prediction: "Barcelona", result: "win", profit: 31.5, date: "2026-02-24", confidence: 70 },
  { id: "b8", match: "Cienciano vs Boys", sport: "FÚTBOL", amount: 15, odds: 2.30, prediction: "Cienciano", result: "loss", profit: -15, date: "2026-02-24", confidence: 52 },
];

export const mockUser: UserProfile = {
  name: "Carlos Mendoza",
  email: "carlos@betai.com",
  balance: 1847.50,
  totalProfit: 847.50,
  winRate: 73.2,
  totalBets: 156,
  memberSince: "2025-06-15",
  plan: "Pro Trader",
  autobotActive: true,
  riskMode: "conservador",
};

export const performanceData = [
  { day: "Lun", profit: 45, balance: 1200 },
  { day: "Mar", profit: 78, balance: 1278 },
  { day: "Mié", profit: -23, balance: 1255 },
  { day: "Jue", profit: 95, balance: 1350 },
  { day: "Vie", profit: 120, balance: 1470 },
  { day: "Sáb", profit: 67, balance: 1537 },
  { day: "Dom", profit: 150, balance: 1687 },
  { day: "Lun", profit: 88, balance: 1775 },
  { day: "Mar", profit: 72, balance: 1847 },
];

export const sportStats = {
  futbol: { bets: 89, wins: 67, winRate: 75.3, profit: 520 },
  nba: { bets: 42, wins: 30, winRate: 71.4, profit: 210 },
  tenis: { bets: 25, wins: 17, winRate: 68.0, profit: 117.5 },
};
