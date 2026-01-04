import { Citrus, Menu, Search, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo Area */}
        <div className="flex items-center gap-2 md:gap-3">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg shadow-lg shadow-primary/20">
            <Citrus className="h-6 w-6" />
          </div>
          <div className="hidden md:flex flex-col">
            <span className="font-display font-bold text-lg leading-none">Orange</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Web3 Network</span>
          </div>
        </div>

        {/* Search Bar (Hidden on small mobile) */}
        <div className="hidden sm:flex max-w-md w-full relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input 
            placeholder="Search blocks, transactions, hashes..." 
            className="pl-10 bg-muted/40 border-transparent focus:bg-background focus:border-primary/50 transition-all rounded-full"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="sm:hidden">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="sm" className="hidden sm:flex gap-2 rounded-full border-primary/20 hover:border-primary hover:bg-primary/5">
            <Wallet className="h-4 w-4 text-primary" />
            <span className="font-medium">Connect Wallet</span>
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
