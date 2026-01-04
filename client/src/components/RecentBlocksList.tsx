import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { type RecentBlock } from "@shared/schema";
import { Box, ExternalLink, RefreshCw } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface RecentBlocksListProps {
  blocks: RecentBlock[];
  isLoading: boolean;
  onRefresh: () => void;
  className?: string;
}

export function RecentBlocksList({ blocks, isLoading, onRefresh, className }: RecentBlocksListProps) {
  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="space-y-1">
          <CardTitle className="text-xl flex items-center gap-2">
            <Box className="h-5 w-5 text-primary" />
            Recent Blocks
          </CardTitle>
          <CardDescription>Real-time block production and validators</CardDescription>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={onRefresh}
          disabled={isLoading}
          className="h-8 gap-2"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead>Height</TableHead>
                <TableHead>Hash</TableHead>
                <TableHead>Age</TableHead>
                <TableHead className="text-right">Txs</TableHead>
                <TableHead className="text-right">Validator</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading && blocks.length === 0 ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><div className="h-4 w-16 bg-muted animate-pulse rounded" /></TableCell>
                    <TableCell><div className="h-4 w-32 bg-muted animate-pulse rounded" /></TableCell>
                    <TableCell><div className="h-4 w-24 bg-muted animate-pulse rounded" /></TableCell>
                    <TableCell><div className="h-4 w-8 bg-muted animate-pulse rounded ml-auto" /></TableCell>
                    <TableCell><div className="h-4 w-24 bg-muted animate-pulse rounded ml-auto" /></TableCell>
                  </TableRow>
                ))
              ) : (
                blocks.map((block) => (
                  <TableRow key={block.id} className="group cursor-pointer hover:bg-muted/30 transition-colors">
                    <TableCell className="font-mono text-primary font-medium">
                      #{block.blockHeight.toLocaleString()}
                    </TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                      <div className="flex items-center gap-2">
                        {block.hash.substring(0, 8)}...{block.hash.substring(block.hash.length - 8)}
                        <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-50" />
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {formatDistanceToNow(new Date(block.timestamp), { addSuffix: true })}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      <Badge variant="secondary" className="font-normal text-xs">
                        {block.transactions} txns
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="text-sm font-medium">{block.validator}</span>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
