export default function PublicFooter() {
  return (
    <footer className="border-t border-border py-6 px-8 flex flex-col md:flex-row items-center justify-between gap-4 mt-auto">
      <div className="text-primary font-heading text-lg font-bold">Flavoro</div>
      <p className="text-muted-foreground text-xs text-center">© 2024 Flavoro. All rights reserved. Designed for The Connoisseur.</p>
      <div className="flex items-center gap-5 text-xs text-muted-foreground">
        <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
        <a href="#" className="hover:text-foreground transition-colors">Cookie Policy</a>
        <a href="#" className="hover:text-foreground transition-colors">Support</a>
      </div>
    </footer>
  );
}