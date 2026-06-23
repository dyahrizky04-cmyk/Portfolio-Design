export function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="border-t border-white/5 bg-black/40 py-8 relative z-10" data-testid="footer">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-xl font-heading font-bold tracking-tight text-white flex items-center gap-2">
          <span className="text-primary">&lt;</span>
          Alex Chen
          <span className="text-primary">/&gt;</span>
        </div>
        
        <p className="text-muted-foreground text-sm text-center md:text-left">
          &copy; {year} Alex Chen. All rights reserved.
        </p>
        
        <div className="text-sm text-muted-foreground">
          Built with React & Tailwind
        </div>
      </div>
    </footer>
  );
}
