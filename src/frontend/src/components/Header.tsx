export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src="/assets/FB_IMG_1750339888934.jpg" 
            alt="DEAL PROPERTIES DREAM HOMES - Circular logo with handshake icon" 
            className="h-12 w-12 object-cover rounded-full"
          />
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-primary">DEAL PROPERTIES</span>
            <span className="text-xs text-muted-foreground">Your Trusted Real Estate Partner</span>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <a href="#home" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Home
          </a>
          <a href="#about" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            About
          </a>
          <a href="#services" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Services
          </a>
          <a href="#contact" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
