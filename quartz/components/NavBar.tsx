import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

const NavBar: QuartzComponent = (_props: QuartzComponentProps) => {
  return (
    <nav class="frankarr-nav">
      <a href="/" class="nav-home">frankarr wiki</a>
      <ul class="nav-links">
        <li><a href="/posts">Platforms</a></li>
        <li><a href="/era">Eras</a></li>
      </ul>
    </nav>
  )
}

NavBar.css = `
.frankarr-nav {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 1rem;
  border-bottom: 1px solid var(--lightgray);
  margin-bottom: 0;
  flex-wrap: nowrap;
  gap: 1rem;
  width: 100vw;
  box-sizing: border-box;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: var(--light);
}

.frankarr-nav .nav-home {
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--dark);
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
}

.frankarr-nav .nav-home:hover {
  color: var(--secondary);
}

.frankarr-nav .nav-links {
  display: flex;
  flex-direction: row;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 1.2rem;
  flex-wrap: nowrap;
  flex-shrink: 0;
}

.frankarr-nav .nav-links li {
  margin: 0;
  padding: 0;
}

.frankarr-nav .nav-links a {
  font-size: 0.85rem;
  color: var(--darkgray);
  text-decoration: none;
  white-space: nowrap;
}

.frankarr-nav .nav-links a:hover {
  color: var(--secondary);
  text-decoration: underline;
}
`

export default (() => NavBar) satisfies QuartzComponentConstructor
