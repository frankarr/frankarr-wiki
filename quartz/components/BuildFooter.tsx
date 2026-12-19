import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

// BUILD_TIME is replaced at build time
const BUILD_TIME = new Date().toUTCString()

const BuildFooter: QuartzComponent = (_props: QuartzComponentProps) => {
  return (
    <footer class="frankarr-build-footer">
      <span>Built {BUILD_TIME}</span>
      <span>·</span>
      <a href="https://frankarr.com" class="external">frankarr.com</a>
    </footer>
  )
}

BuildFooter.css = `
.frankarr-build-footer {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem;
  border-top: 1px solid var(--lightgray);
  margin-top: 1rem;
  font-size: 0.75rem;
  color: var(--gray);
  width: 100vw;
  box-sizing: border-box;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: var(--light);
}

.frankarr-build-footer a {
  color: var(--gray);
  font-weight: normal;
}

.frankarr-build-footer a:hover {
  color: var(--secondary);
}
`

export default (() => BuildFooter) satisfies QuartzComponentConstructor
