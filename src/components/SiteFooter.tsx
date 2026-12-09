import { Link } from 'react-router';

export function SiteFooter() {
  return (
    <footer className="shell">
      <div className="normal-text flex items-center justify-between gap-4 border-t border-divider py-4">
        <p className="text-muted">Love ❤️, Death 💀 &amp; TU Delft 🎓</p>
        <Link to="/legal" className="shrink-0 text-accent hover:underline">Legal</Link>
      </div>
    </footer>
  );
}
