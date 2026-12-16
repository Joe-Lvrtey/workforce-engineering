import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "../header";
import { Footer } from "../footer";
import { delay } from "../delay";

export const metadata: Metadata = {
  title: "About Us",
  description: "Workforce Engineering Limited is a Ghanaian engineering and construction firm, established in 2013 and headquartered in Accra, delivering construction, civil engineering, supply of goods and consultancy, and community projects in rural Ghana.",
  alternates: { canonical: "/" },
};

const ceo = {
  name: "Ing. Bisarat Ahmed Saeed",
  shortName: "Ing. Saeed",
  title: "Chief Executive Officer",
  years: "20",
};

const impact = [
  { title: "Education", body: "Classrooms and school buildings for communities where children were learning in makeshift or unsafe structures." },
  { title: "Health", body: "Clinics and health facilities for areas where care was once given under trees, with no shelter, water or power." },
  { title: "Donor partnerships", body: "We identify community needs, prepare the proposals and help secure funding from donors and development partners." },
  { title: "Fresh thinking", body: "Practical, low-maintenance designs and modern methods that suit rural sites and keep running costs down for years." },
];

export default function AboutUs() {
  return <><Header current="about" />
    <main><section className="page-hero about-hero"><div className="page-hero-image" /><div className="page-hero-shade" /><div className="page-hero-content"><p className="eyebrow light">ABOUT WORKFORCE ENGINEERING</p><h1>Engineering<br />progress. <em>Building</em><br /><em>the future.</em></h1><p>Ghanaian engineering and construction expertise, from planning through to completion.</p></div><div className="page-breadcrumb"><Link href="/">HOME</Link><span>/</span> ABOUT US</div></section>
      <section className="about-story section-wrap"><div data-reveal><p className="eyebrow">OUR STORY</p><span className="small-rule" /></div><div className="story-copy" data-reveal><h2>Engineering and construction, <em>built around your project.</em></h2><p>Workforce Engineering Limited is a Ghanaian engineering and construction firm, established in 2013 and headquartered in Accra. We deliver road and building construction, civil engineering, real estate development, transportation, supply of goods and consultancy services, taking projects from planning through to completion.</p><p>We bring new ideas to every job, from smarter designs and modern construction methods to better ways of supervising work on site, so our clients get value that lasts.</p></div></section>

      <section className="statement section-wrap">
        <div data-reveal><p className="eyebrow">BEYOND THE CITY</p><span className="small-rule" /></div>
        <div data-reveal><h2>Changing the story of <em>rural communities.</em></h2><p>In too many rural communities, children learn in structures that should have been replaced long ago, and health workers treat patients under trees because there is no clinic to work in. We go into these communities, listen to what they need, and work with donors and development partners to fund and build the schools and health facilities that change that story.</p><p>Our team has served as consultants on community projects funded by the Embassy of Japan, supervising construction from groundwork to handover so every facility is built to standard and ready to serve.</p></div>
      </section>

      <section className="reasons"><div className="section-wrap">
        <div className="reasons-heading" data-reveal><p className="eyebrow light">COMMUNITY IMPACT</p><h2>Projects that <em>serve people.</em></h2></div>
        <div className="reason-grid">{impact.map((item, i) => <article key={item.title} data-reveal style={delay(i * 90)}><span>0{i + 1}</span><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
      </div></section>

      <section className="what-we-do-section"><div className="section-wrap"><div className="what-we-do-heading" data-reveal><div><p className="eyebrow">WHAT WE DO</p><h2>From first plan<br />to <em>final inspection.</em></h2></div><p>We guide each project through four clear stages, bringing care and technical expertise from early planning to final handover.</p></div><div className="process-grid"><article data-reveal><span>01</span><div className="process-symbol">⌕</div><h3>Plan</h3><p>Every project starts with careful groundwork: site assessment, feasibility, budgeting and regulatory checks, so there are no surprises later.</p></article><article data-reveal style={delay(90)}><span>02</span><div className="process-symbol">⌑</div><h3>Design</h3><p>Our engineers develop practical, cost-effective designs for roads, buildings and civil works, tailored to each site and client.</p></article><article data-reveal style={delay(180)}><span>03</span><div className="process-symbol">⌂</div><h3>Build</h3><p>We manage construction from mobilisation to handover, keeping work on schedule, on budget and to specification.</p></article><article data-reveal style={delay(270)}><span>04</span><div className="process-symbol">✓</div><h3>Inspect &amp; Test</h3><p>Before handover, every job is inspected and tested against the required standards, so clients get work that lasts.</p></article></div><div className="section-more" data-reveal><Link className="text-link" href="/what-we-do">Explore our services <span>→</span></Link></div></div></section>

      <section className="project-row project-row-flip"><div className="section-wrap project-inner">
        <figure className="project-media project-media-portrait ceo-photo" data-reveal>
          {/* eslint-disable-next-line @next/next/no-img-element -- static local photo, sized by CSS */}
          <img src="/ceo.jpg" alt={`${ceo.name}, ${ceo.title} of Workforce Engineering Limited`} width={820} height={1040} loading="lazy" /><figcaption>{ceo.title}</figcaption></figure>
        <div className="project-copy" data-reveal style={delay(120)}>
          <p className="eyebrow">MEET OUR CEO</p>
          <h2>{ceo.name}</h2>
          <p>{ceo.shortName} is a construction expert with over {ceo.years} years of experience in road, building and civil engineering works across Ghana. He founded Workforce Engineering in 2013 with a simple idea: clients deserve a contractor who says what they will do, and then does it.</p>
          <p>He is known on site for his technical competence and attention to detail, and for staying close to every project from first survey to final handover. Under his leadership the company has grown from city construction into community projects that bring schools and health facilities to rural Ghana.</p>
          <ul><li><span>↗</span>Construction expert with {ceo.years}+ years of experience</li><li><span>↗</span>Hands-on supervision on every project</li><li><span>↗</span>A record of delivering what is promised</li></ul>
        </div>
      </div></section>

      <section className="values-section"><div className="section-wrap values-layout"><div data-reveal><p className="eyebrow light">WHAT GUIDES US</p><h2>Our work is shaped<br />by <em>our values.</em></h2></div><div className="values-list"><article data-reveal><span>01</span><div><h3>Integrity, always</h3><p>We speak plainly, keep our commitments and take responsibility for the quality of our work.</p></div></article><article data-reveal><span>02</span><div><h3>Care in the craft</h3><p>We pay attention to the decisions and details that make a project safe, useful and enduring.</p></div></article><article data-reveal><span>03</span><div><h3>Better together</h3><p>We listen, collaborate and respect the experience each person brings to the project.</p></div></article></div></div></section>
      <section className="about-cta section-wrap" data-reveal><p className="eyebrow">LET’S GET TO WORK</p><h2>Have a vision? Let’s <em>build it.</em></h2><Link className="button button-dark" href="/projects">See our work <span>→</span></Link></section>
    </main><Footer /></>;
}
