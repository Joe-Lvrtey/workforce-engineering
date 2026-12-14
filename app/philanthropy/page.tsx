import type { Metadata } from "next";
import Link from "next/link";
import { openGraphBase, site } from "../site";
import { Header } from "../header";
import { Footer } from "../footer";
import { delay } from "../delay";

const description =
  "Boreholes, schools, clinics and hospitals for rural Ghana. How Workforce Engineering Limited works with communities, government and international partners to deliver aid-funded projects.";

export const metadata: Metadata = {
  title: "Philanthropy",
  description,
  alternates: { canonical: "/philanthropy" },
  openGraph: { ...openGraphBase, url: "/philanthropy", title: `Philanthropy | ${site.name}`, description },
};

type Initiative = {
  tag: string;
  title: string;
  location: string;
  body: string;
  outcomes: string[];
  image: string;
  alt: string;
  portrait?: boolean;
};

// TODO: placeholder content. Replace every initiative, figure and place name with real projects,
// and swap the representative Wikimedia Commons photos for our own (then update `credits`).
const initiatives: Initiative[] = [
  {
    tag: "CLEAN WATER",
    title: "Boreholes for rural communities",
    location: "Northern Region",
    body: "Many villages still walk kilometres to fetch water from open ponds and streams. We site, drill and mechanise boreholes close to homes and schools, and train local committees to maintain the pumps long after we leave.",
    outcomes: ["24 boreholes drilled and fitted", "Around 9,000 people with safe water", "Water committees trained in every community"],
    image: "/borehole-drilling.jpg",
    alt: "A drilling rig sinking a borehole beside a building in Northern Ghana",
    portrait: true,
  },
  {
    tag: "HEALTH",
    title: "Clinics where care was given under trees",
    location: "Upper East Region",
    body: "In some communities nurses were seeing patients under trees, with no shelter, water or power. We built community health compounds with consulting rooms, a maternity ward and staff quarters, so care can happen safely, day and night.",
    outcomes: ["3 health compounds completed", "Maternity and consulting rooms", "Solar power and running water"],
    image: "/chps-compound.jpg",
    alt: "A single-storey community health compound with a green roof in rural Ghana",
  },
  {
    tag: "HOSPITALS",
    title: "District hospitals and wards",
    location: "Volta Region",
    body: "Where a health compound is not enough, we build larger facilities: outpatient departments, wards and theatres that let districts treat patients close to home instead of sending them hours away for care.",
    outcomes: ["Outpatient and ward blocks", "Built to Ghana Health Service standards", "Delivered with government and donor partners"],
    image: "/hospital-construction.jpg",
    alt: "A hospital building under construction in a hilly district of Ghana",
  },
  {
    tag: "EDUCATION",
    title: "Classrooms that change the story",
    location: "Savannah Region",
    body: "Children deserve to learn in a safe, dry room. We have replaced makeshift and unsafe structures with durable classroom blocks, complete with furniture, toilets and water, giving whole communities a reason to keep their children in school.",
    outcomes: ["5 classroom blocks built", "Over 1,200 pupils in new classrooms", "Toilets and water on every site"],
    image: "/rural-school.jpg",
    alt: "A long single-storey school building at the foot of a rocky hill",
  },
  {
    tag: "PARTNERSHIPS",
    title: "Helping government deliver foreign aid",
    location: "Nationwide",
    body: "We work alongside district assemblies and government agencies to turn donor funding into finished projects. From needs assessments and proposals to supervision and handover, we help make sure aid from foreign partners, including the Embassy of Japan, reaches the communities it was meant for.",
    outcomes: ["Needs assessments and proposals", "Consultancy on donor-funded projects", "Supervision, reporting and handover"],
    image: "/borehole-community.jpg",
    alt: "Women gathered with water containers at a borehole in Northern Ghana",
    portrait: true,
  },
];

const gallery = [
  { image: "/gallery-drilling-rig.jpg", tag: "Boreholes", alt: "A drilling rig sinking a borehole in a village" },
  { image: "/gallery-hand-pump.jpg", tag: "Boreholes", alt: "A girl pumping water from a borehole hand pump in the Upper East Region" },
  { image: "/gallery-school-block.jpg", tag: "Schools", alt: "A single-storey school block with a bench in the foreground" },
  { image: "/gallery-borehole.jpg", tag: "Boreholes", alt: "Young people gathered around a community borehole pump" },
  { image: "/gallery-classroom.jpg", tag: "Schools", alt: "Pupils writing at their desks in a classroom" },
  { image: "/gallery-rural-clinic.jpg", tag: "Health", alt: "A small rural clinic building with a veranda" },
];

const figures: { value: string; count?: number; suffix?: string; label: string }[] = [
  { value: "24", count: 24, suffix: "", label: "Boreholes drilled" },
  { value: "15,000+", count: 15000, suffix: "+", label: "People reached" },
  { value: "10", count: 10, suffix: "", label: "Schools, clinics and hospitals" },
  { value: "6", count: 6, suffix: "", label: "Regions served" },
];

const approach = [
  { title: "Listen first", body: "We visit each community, meet its leaders and find out what is really needed." },
  { title: "Secure funding", body: "We prepare proposals and work with donors, government and development partners." },
  { title: "Build properly", body: "Our own engineers deliver the work to the same standard as any paid project." },
  { title: "Hand over for good", body: "We train local people to care for what we build, so it keeps serving them." },
];

const credits = [
  { file: "community-hand-pump.jpg", author: "Kwameghana (Bright Kwame Ayisi)", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:A_group_of_children_collecting_water_at_a_pipe_well.jpg" },
  { file: "borehole-drilling.jpg", author: "Sir Amugi", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Drilling_of_borehole_in_Northern_Ghana.jpg" },
  { file: "chps-compound.jpg", author: "Samaru Samaru", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Kakpagyili_CHPS_Compound.jpg" },
  { file: "rural-school.jpg", author: "Salma A. L Suhuyini", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:School_building_at_the_foot_of_a_rocky_hill.jpg" },
  { file: "hospital-construction.jpg", author: "Joseph Archibald Whadji", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Hospital_Project_in_Ve_in_the_Afadzato_South_District.jpg" },
  { file: "gallery-drilling-rig.jpg", author: "Kradolferp", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Borehole_drilling_truck.jpg" },
  { file: "gallery-hand-pump.jpg", author: "Sir Amugi", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:A_lady_fetching_water_from_the_borehole_at_sirigu(upper_east_of_Ghana).jpg" },
  { file: "gallery-school-block.jpg", author: "Abda.rahma", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:A_school_block.jpg" },
  { file: "gallery-borehole.jpg", author: "Amuzujoe", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Borehole_01.jpg" },
  { file: "gallery-classroom.jpg", author: "Amuzujoe", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Pupil_writing.jpg" },
  { file: "gallery-rural-clinic.jpg", author: "Kwameghana", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Clinic_cum_home.jpg" },
  { file: "borehole-community.jpg", author: "Sir Amugi", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Women_gathered_to_fetch_Water_at_a_borehole_in_Northern_Ghana_01.jpg" },
];

export default function Philanthropy() {
  return <><Header current="philanthropy" />
    <main>
      <section className="page-hero philanthropy-hero"><div className="page-hero-image"/><div className="page-hero-shade"/><div className="page-hero-content"><p className="eyebrow light">PHILANTHROPY</p><h1>Building for<br /><em>communities.</em></h1><p>Boreholes, schools, clinics and hospitals for rural Ghana, delivered with government and international partners.</p></div><div className="page-breadcrumb"><Link href="/">HOME</Link><span>/</span> PHILANTHROPY</div></section>

      <section className="statement section-wrap">
        <div data-reveal><p className="eyebrow">WHY WE DO IT</p><span className="small-rule"/></div>
        <div data-reveal><h2>Engineering is about people, <em>not just structures.</em></h2><p>Across rural Ghana, too many communities still lack safe water, proper classrooms and a place to see a nurse. We use our engineering skills, and our relationships with donors and government, to close those gaps one community at a time.</p></div>
      </section>

      <section className="figures"><div className="section-wrap figures-grid">
        {figures.map((f, i) => <div className="figure" key={f.label} data-reveal style={delay(i * 90)}><strong data-count={f.count} data-suffix={f.suffix}>{f.value}</strong><span>{f.label}</span></div>)}
      </div></section>

      <section className="project-list">
        {initiatives.map((p, i) => (
          <article className={`project-row ${i % 2 ? "project-row-flip" : ""}`} key={p.title}>
            <div className="section-wrap project-inner">
              <figure className={`project-media ${p.portrait ? "project-media-portrait" : ""}`} data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element -- static local photo, sized by CSS */}
                <img src={p.image} alt={p.alt} loading={i === 0 ? "eager" : "lazy"} />
                <figcaption>Representative image</figcaption>
              </figure>
              <div className="project-copy" data-reveal style={delay(120)}>
                <p className="eyebrow">{p.tag} <i>· {p.location}</i></p>
                <h2>{p.title}</h2>
                <p>{p.body}</p>
                <ul>{p.outcomes.map((s) => <li key={s}><span>↗</span>{s}</li>)}</ul>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="field-gallery"><div className="section-wrap">
        <div className="sectors-heading" data-reveal><p className="eyebrow">IN THE FIELD</p><h2>Boreholes, schools <em>and clinics.</em></h2></div>
        <div className="gallery-grid">
          {gallery.map((g, i) => (
            <figure className="gallery-item" key={g.image} data-reveal style={delay((i % 3) * 90)}>
              {/* eslint-disable-next-line @next/next/no-img-element -- static local photo, sized by CSS */}
              <img src={g.image} alt={g.alt} loading="lazy" />
              <figcaption>{g.tag}</figcaption>
            </figure>
          ))}
        </div>
        <p className="gallery-note">Representative images.</p>
      </div></section>

      <section className="stages"><div className="section-wrap">
        <div className="reasons-heading" data-reveal><p className="eyebrow light">HOW WE WORK WITH COMMUNITIES</p><h2>From first visit <em>to lasting impact.</em></h2></div>
        <ol className="stage-track">{approach.map((s, i) => <li key={s.title} data-reveal style={delay(i * 110)}><span>0{i + 1}</span><h3>{s.title}</h3><p>{s.body}</p></li>)}</ol>
      </div></section>

      <section className="about-cta section-wrap" data-reveal><p className="eyebrow">PARTNER WITH US</p><h2>Fund a project. <em>Change a community.</em></h2><p className="cta-note">Donors, development partners and government agencies: let’s talk about where your support can do the most good.</p><div className="cta-actions"><a className="button button-dark" href={`mailto:${site.email}`}>Get in touch <span>↗</span></a><Link className="text-link" href="/projects">See our projects <span>→</span></Link></div></section>

      <section className="photo-credits section-wrap"><p>Photos: {credits.map((c, i) => <span key={c.file}>{i > 0 && " · "}<a href={c.source} target="_blank" rel="noopener noreferrer">{c.author}</a> ({c.license})</span>)}, via Wikimedia Commons.</p></section>
    </main><Footer/></>;
}
