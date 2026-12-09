import './Hub.css';

const appUrl = 'https://contractorsight-pilot.onrender.com/';
const consultingEmail = 'mailto:rkreischer@kreischtech.com?subject=KreischTech%20consulting%20inquiry';
const playUrl = 'https://play.google.com/store/apps/details?id=com.kreischtech.contractorsight';

function UserGuide() {
  return <div className="hub">
    <header className="hub-nav"><a className="brand" href="/"><img src="/contractorsight-logo.png" alt="" /><span>KreischTech</span></a><a className="nav-open" href={appUrl}>Open web app ↗</a></header>
    <main id="main">
      <section className="consulting-hero"><p className="eyebrow">CONTRACTOR SIGHT · DOCUMENTATION</p><h1>Contractor Sight User Guide</h1><p className="intro">From your first jobsite photo to a more organized project. A quick-start guide for contractors and DIY homeowners.</p><div className="hub-actions"><a className="hub-button primary" href={appUrl}>Open Contractor Sight</a><a className="hub-button secondary" href={playUrl}>Get it on Google Play</a></div></section>
      <section className="hub-features"><h2>Getting started</h2><p>Open the web app or install the Android app, create an account or sign in, and start a project. Add a project description, location and measurements as applicable. Available tools and allowances may vary by plan.</p><h2>Core features</h2><div className="feature-grid">
      <article><h3>1. AI jobsite analysis</h3><p>Take or upload a clear photo, describe the work you want to do, and review the observations and potential challenges. Add context or ask follow-up questions with Ask Joe.</p></article>
      <article><h3>2. Estimates</h3><p>Enter the scope, dimensions and relevant labor assumptions. Review the estimated costs and adjust them to reflect your actual job and supplier quotes.</p></article>
      <article><h3>3. Materials and pricing</h3><p>Use the project details to develop a material list. Verify quantities, waste allowances, local prices and availability before ordering.</p></article>
      <article><h3>4. Designs and plans</h3><p>Describe the desired result and provide reference photos or dimensions when using the design tools. Review generated concepts and plans before construction.</p></article>
      <article><h3>5. Building code guidance</h3><p>Provide the project location and type of work when requesting code guidance. Confirm applicable requirements with the local building authority.</p></article>
      <article><h3>6. Project and customer management</h3><p>Organize project photos, notes, work items and costs. Use customer sharing to provide selected progress updates and milestones without exposing internal finances.</p></article>
      </div><p className="judgment">AI outputs are planning aids, not certified estimates, engineered plans or determinations of safety or code compliance. Review all results before relying on them.</p></section>
      <section className="hub-support"><div><h2>Need help?</h2><p>If an analysis fails, check your connection and try a clear image in a supported format. For account, billing or feature questions, contact support with a description of the issue. Never send passwords or payment details.</p></div><a className="hub-button secondary" href="mailto:rkreischer@kreischtech.com?subject=Contractor%20Sight%20Support">Contact support</a></section>
    </main><footer className="hub-footer"><a href="/contractorsight">Contractor Sight</a><a href="/">KreischTech home</a></footer>
  </div>;
}

function PricingPage() {
  return <div className="hub">
    <header className="hub-nav"><a className="brand" href="/"><img src="/contractorsight-logo.png" alt="" /><span>KreischTech</span></a><a className="nav-open" href={appUrl}>Open web app ↗</a></header>
    <main id="main"><section className="consulting-hero"><p className="eyebrow">CONTRACTOR SIGHT · PRICING</p><h1>Save 50% in your first year</h1><p className="intro">Introductory pricing for contractors, businesses and DIY homeowners. Choose the plan that fits your projects.</p><a className="hub-button primary" href={appUrl}>View current prices and plans</a></section>
    <section className="hub-features"><h2>Choose your billing option</h2><div className="feature-grid">
    <article><h3>Monthly subscriptions</h3><p>50% off monthly subscription pricing for the first year. Regular pricing applies afterward.</p><a href={appUrl}>View monthly plans ↗</a></article>
    <article><h3>Annual subscriptions</h3><p>50% off the first year of annual billing. Annual plans offer the equivalent of two months free compared with monthly billing. AI allowances remain monthly.</p><a href={appUrl}>View annual plans ↗</a></article>
    <article><h3>Additional AI usage</h3><p>Get 50% off your first eligible one-time purchase. Subsequent purchases are at regular prices. Additional usage purchases are not subscriptions.</p><a href={appUrl}>View available purchases ↗</a></article></div><p className="judgment">Exact prices, included allowances, eligibility, renewal charges and applicable taxes are shown in the app before purchase. Review checkout terms before subscribing.</p></section>
    <section className="hub-support"><div><h2>30-day money-back guarantee</h2><p>Available subject to eligibility, including consistent use of the features within 30 days of your first subscription. Contact support for the applicable refund terms and to request a refund.</p></div><a className="hub-button secondary" href="mailto:rkreischer@kreischtech.com?subject=Contractor%20Sight%20Pricing">Contact support</a></section>
    </main><footer className="hub-footer"><a href="/contractor-sight/guide">User guide</a><a href="/contractorsight">Contractor Sight</a><a href={playUrl}>Google Play</a></footer></div>;
}

export default function App() {
  if (window.location.pathname.replace(/\/$/, '') === '/contractor-sight/pricing') return <PricingPage />;
  if (window.location.pathname.replace(/\/$/, '') === '/contractor-sight/guide') return <UserGuide />;
  return <div className="hub">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="hub-nav"><a className="brand" href="/" aria-label="KreischTech home"><img src="/contractorsight-logo.png" alt="" /><span>KreischTech<small>AI consulting and software</small></span></a><a className="nav-open" href={appUrl}>Open web app <span aria-hidden="true">↗</span></a></header>
    <main id="main">
      <section className="consulting-hero" aria-labelledby="consulting-title">
        <p className="eyebrow">KREISCHTECH AI CONSULTING</p>
        <h1 id="consulting-title">AI consulting and business planning for small businesses</h1>
        <p className="intro">We help owners build business plans, bring AI into the tools they already use, and automate repetitive work. Start with a new business idea or a process that takes too much of your team's time.</p>
        <div className="hub-actions">
          <a className="hub-button primary" href={consultingEmail}>Talk about your project</a>
          <a className="hub-button secondary" href="/contractorsight">Explore Contractor Sight</a>
        </div>
      </section>
      <section className="hub-features" aria-labelledby="services-title">
        <h2 id="services-title">Consulting services</h2>
        <div className="feature-grid">
          <article><h3>Business planning</h3><p>Turn your idea into a written plan with target customers, startup costs, revenue assumptions, and milestones.</p></article>
          <article><h3>AI integration</h3><p>Choose AI tools for your business and set them up for tasks such as drafting internal documents, organizing project notes, and answering common questions.</p></article>
          <article><h3>Automation and training</h3><p>Streamline repeat work like intake, follow-ups, and reporting. Give your team practical training and a process for reviewing AI output.</p></article>
        </div>
      </section>
      <section className="hub-hero product-hero" id="contractorsight" aria-labelledby="product-title">
        <div><p className="eyebrow">CONTRACTOR SIGHT BY KREISCHTECH</p><h2 id="product-title">Turn jobsite photos into project plans</h2><p className="intro">Turn jobsite photos into useful observations, cost estimates, and next steps. Keep projects moving with Ask Joe, project organization and customer connections through Branche.</p><div className="hub-actions"><a className="hub-button primary" href={appUrl}>Open Contractor Sight <span aria-hidden="true">↗</span></a><a className="hub-button secondary" href="/contractor-sight/guide">User guide</a><a className="hub-button secondary" href="/contractor-sight/pricing">Pricing</a><a className="hub-button secondary" href="#android">Get it on Android <span aria-hidden="true">↓</span></a></div><p className="fine">Use the web app on your phone, tablet, or computer.</p><a className="product-hunt-badge" href="https://www.producthunt.com/products/contractorsight-by-kreischtech?embed=true&amp;utm_source=badge-featured&amp;utm_medium=badge&amp;utm_campaign=badge-contractor-sight" target="_blank" rel="noopener noreferrer"><img alt="Contractor Sight - Jobsite photo to estimate, Connects Clients and Contractors | Product Hunt" width="250" height="54" src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1342237&amp;theme=light&amp;t=1796319066458" /></a><div className="hub-actions"><a href="https://launchbuff.com/products/contractor-sight-mtuzlk" target="_blank" rel="noopener noreferrer" title="Featured on LaunchBuff"><img src="https://launchbuff.com/badge-featured-dark.svg" alt="Featured on LaunchBuff" width="256" height="80" /></a></div></div>
        <div className="hero-art"><img src="/contractorsight-feature.png" alt="Contractor Sight: turn jobsite photos into clearer plans" /></div>
      </section>
      <section className="hub-features" aria-labelledby="features-title"><p className="eyebrow">FROM PHOTO TO PLAN</p><h2 id="features-title">Less paperwork. More forward progress.</h2><div className="feature-grid">
        <article><span className="feature-number">01 / OBSERVE</span><h3>Start with a photo</h3><p>Analyze visible jobsite conditions, flag potential concerns, and add your own measurements and notes.</p></article>
        <article><span className="feature-number">02 / PLAN</span><h3>Build out the details</h3><p>Develop estimated costs and material lists as you collect information. Ask Joe for help thinking through the next step.</p></article>
        <article><span className="feature-number">03 / ORGANIZE</span><h3>Keep the job together</h3><p>Bring project photos, work items, crews, and costs into one place, accessible from the field or your desk.</p></article>
      <article><span className="feature-number">04 / CONNECT</span><h3>Keep your customers informed</h3><p>Share progress, selected photos, milestones and expected completion through a private customer link. Exchange simple project messages while keeping internal finances private. No customer account or app download needed.</p></article></div><p className="judgment">You stay in charge. AI observations and estimates need your review; they do not certify structural safety, code compliance, or buildability.</p></section>
      <section className="access-section" id="get-started" aria-labelledby="access-title"><p className="eyebrow">CHOOSE HOW YOU WORK</p><h2 id="access-title">Your jobsite. Your device.</h2><div className="access-grid">
        <article className="access-card"><span className="badge">WEB APP</span><h3>Open it. Get to work.</h3><p>Use Contractor Sight in your browser on Android, iPhone, tablet, or computer. Sign in to your account to access your workspace.</p><a className="hub-button primary" href={appUrl}>Launch web app <span aria-hidden="true">↗</span></a><p className="fine">No app-store download required. Plans and AI allowances are shown in the app.</p></article>
        <article className="access-card" id="android"><span className="badge muted">GOOGLE PLAY · ANDROID</span><h3>Get Contractor Sight on Android.</h3><p>Download Contractor Sight from its public Google Play listing.</p><a className="hub-button secondary" href={playUrl}>Get it on Google Play <span aria-hidden="true">↗</span></a><p className="fine">Availability depends on your device and region.</p></article>
      </div></section>
      <section className="hub-support"><div><p className="eyebrow">BUILT WITH CONTRACTORS</p><h2>Have a question or an idea?</h2><p>Tell us what would make your next job easier. Having work done? Recommend Contractor Sight to your contractor for clearer progress updates and a simple place to ask questions.</p></div><a className="hub-button secondary" href="mailto:rkreischer@kreischtech.com">Contact KreischTech</a></section>
    </main>
    <footer className="hub-footer"><div><strong>KreischTech</strong><p>Kreischtech Contractors LLC, doing business as KreischTech</p></div><a href="mailto:rkreischer@kreischtech.com">rkreischer@kreischtech.com</a></footer>
  </div>;
}
