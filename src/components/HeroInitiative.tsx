import './HeroInitiative.css'

/** Biofactor One Health page, reached through the /go/one-health/ endpoint (public/.htaccess + vite.config.ts). */
const ONE_HEALTH_URL = '/go/one-health/'

/** "An initiative by Biofac Inputs" pill shown at the top of the Home hero. */
export default function HeroInitiative() {
  return (
    <a className="hero-initiative" href={ONE_HEALTH_URL} target="_blank" rel="noopener noreferrer"
      aria-label="An initiative by Biofac Inputs Pvt. Ltd. (opens in a new tab)">
      <span className="hi-leaf" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      </span>
      <span className="hi-text">
        <small>AN INITIATIVE BY</small>
        <b>Biofac Inputs Pvt. Ltd.</b>
      </span>
      <span className="hi-go" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </a>
  )
}
