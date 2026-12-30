import { Brand } from "./Brand";

export function Header() {
  return <header className="site-header">
    <div className="header-inner page-shell">
      <Brand />
      <nav aria-label="Main navigation" className="main-nav">
        <a href="#directory" className="nav-current">Directory</a>
        <a href="#how-it-works">How it works</a>
      </nav>
    </div>
  </header>;
}

