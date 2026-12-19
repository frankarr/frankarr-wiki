import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

const NavBar: QuartzComponent = (_props: QuartzComponentProps) => {
  return (
    <nav class="frankarr-nav">
      <a href="/" class="nav-home">Frank Arrigo Wiki</a>
      <ul class="nav-links">
        <li><a href="/posts">Platforms</a></li>
        <li><a href="/era">Eras</a></li>
        <li><a href="/posts/twitter">Twitter / X</a></li>
        <li><a href="/posts/linkedin">LinkedIn</a></li>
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
  padding: 0.6rem 0;
  border-bottom: 1px solid var(--lightgray);
  margin-bottom: 0.5rem;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.frankarr-nav .nav-home {
  font-weight: 700;
  font-size: 1rem;
  color: var(--dark);
  text-decoration: none;
  white-space: nowrap;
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
  gap: 1.5rem;
  flex-wrap: wrap;
}

.frankarr-nav .nav-links li {
  margin: 0;
  padding: 0;
}

.frankarr-nav .nav-links a {
  font-size: 0.9rem;
  color: var(--darkgray);
  text-decoration: none;
  white-space: nowrap;
}

.frankarr-nav .nav-links a:hover {
  color: var(--secondary);
  text-decoration: underline;
}

@media (max-width: 600px) {
  .frankarr-nav {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.4rem;
  }
  .frankarr-nav .nav-links {
    gap: 1rem;
  }
}
`

export default (() => NavBar) satisfies QuartzComponentConstructor
