import { motion } from "framer-motion";
import { Match } from "@/data/mockData";
import { Zap } from "lucide-react";

interface MatchCardProps {
  match: Match;
  index: number;
}

export default function MatchCard({ match, index }: MatchCardProps) {
  const isLive = match.status === "live";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="glass-card p-4 hover:border-primary/50 transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-primary/20 text-accent">
          {match.sport}
        </span>
        <div className="flex items-center gap-1.5">
          {isLive && <span className="pulse-dot" />}
          <span className={`text-xs font-medium ${isLive ? "text-profit" : "text-muted-foreground"}`}>
            {isLive ? "EN VIVO" : "Próximo"}
          </span>
        </div>
      </div>

      <div className="text-xs text-muted-foreground mb-2">{match.league}</div>

      <div className="flex items-center justify-between mb-3">
        <div className="flex-1">
          <div className="font-semibold text-sm">{match.teamA}</div>
          <div className="text-xs text-muted-foreground">vs</div>
          <div className="font-semibold text-sm">{match.teamB}</div>
        </div>
        {isLive && match.scoreA !== undefined && (
          <div className="text-right font-mono">
            <div className="text-lg font-bold">{match.scoreA}</div>
            <div className="text-xs text-muted-foreground">-</div>
            <div className="text-lg font-bold">{match.scoreB}</div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Zap className="w-3.5 h-3.5 text-warning" />
          <span className="text-xs text-muted-foreground">Prob</span>
          <span className={`text-sm font-bold ${match.probability >= 65 ? "text-profit" : match.probability >= 50 ? "text-warning" : "text-loss"}`}>
            {match.probability}%
          </span>
        </div>
        <span className="text-xs font-mono text-muted-foreground">x{match.odds}</span>
      </div>

      <div className="mt-3 w-full bg-muted rounded-full h-1.5">
        <div
          className="h-1.5 rounded-full transition-all duration-500"
          style={{
            width: `${match.probability}%`,
            background: match.probability >= 65 ? "hsl(var(--profit))" : match.probability >= 50 ? "hsl(var(--warning))" : "hsl(var(--loss))",
          }}
        />
      </div>
    </motion.div>
  );
}
