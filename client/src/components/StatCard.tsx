import { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change?: {
    value: number;
    label?: string;
  };
  icon: ReactNode;
  className?: string;
  loading?: boolean;
}

export function StatCard({ title, value, change, icon, className, loading }: StatCardProps) {
  return (
    <Card className={cn(
      "overflow-hidden transition-all duration-300 hover:shadow-lg border-border/50", 
      className
    )}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          {title}
        </CardTitle>
        <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center text-primary">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="h-8 w-24 animate-pulse bg-muted rounded" />
        ) : (
          <div className="space-y-1">
            <div className="text-2xl font-bold font-display">{value}</div>
            {change && (
              <p className={cn(
                "text-xs font-medium flex items-center gap-1",
                change.value >= 0 ? "text-emerald-500" : "text-rose-500"
              )}>
                {change.value >= 0 ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                <span className="font-semibold">{Math.abs(change.value)}%</span>
                <span className="text-muted-foreground ml-1 font-normal">
                  {change.label || "vs yesterday"}
                </span>
              </p>
            )}
          </div>
        )}
      </CardContent>
      {/* Decorative gradient blob in background */}
      <div className="absolute -right-6 -bottom-6 h-24 w-24 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-2xl pointer-events-none" />
    </Card>
  );
}
