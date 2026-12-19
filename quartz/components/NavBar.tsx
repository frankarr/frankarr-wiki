import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

const NavBar: QuartzComponent = (_props: QuartzComponentProps) => {
  return (
    <nav class="frankarr-nav">
      <a href="/" class="nav-home">frankarr wiki</a>
      <div class="nav-links-wrapper">
        <a href="/posts" class="nav-link">Platforms</a>
        <span class="nav-sep">·</span>
        <a href="/era" class="nav-link">Eras</a>
      </div>
    </nav>
  )
}

NavBar.css = `
.frankarr-nav {
  display: flex;
  flex-direction: row !important;
  align-items: center;
  justify-content: space-between;
  padding: 0.6rem 1rem;
  border-bottom: 1px solid var(--lightgray);
  margin: 0;
  background: var(--light);
}

.frankarr-nav .nav-home {
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--dark);
  text-decoration: none;
  white-space: nowrap;
}

.frankarr-nav .nav-home:hover {
  color: var(--secondary);
}

.frankarr-nav .nav-links-wrapper {
  display: flex;
  flex-direction: row !important;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.frankarr-nav .nav-link {
  font-size: 0.85rem;
  color: var(--darkgray);
  text-decoration: none;
  white-space: nowrap;
  font-weight: normal;
}

.frankarr-nav .nav-link:hover {
  color: var(--secondary);
  text-decoration: underline;
}

.frankarr-nav .nav-sep {
  color: var(--gray);
  font-size: 0.85rem;
}
`

export default (() => NavBar) satisfies QuartzComponentConstructor
