export default function DashboardFooter() {
  return (
    <footer className="flex items-center justify-between px-6 py-4 border-t border-border text-xs text-muted-foreground mt-auto">
      <span className="text-primary font-heading font-bold">Flavoro</span>
      <span>© 2024 Flavoro. All rights reserved. Designed for The Connoisseur.</span>
      <div className="flex items-center gap-4">
        <a href="#" className="hover:text-foreground">Privacy Policy</a>
        <a href="#" className="hover:text-foreground">Terms of Service</a>
        <a href="#" className="hover:text-foreground">Support</a>
      </div>
    </footer>
  );
}