import DownloadIcon from "@/components/DownloadIcon";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import Hero from "@/components/Hero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Reveal";
import { me, skills, projects, experience } from "@/data/portfolio";

const nav = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Work", "work"],
  ["Experience", "experience"],
  ["Contact", "contact"],
] as const;

export default function Page() {
  return (
    <>
      <header className="sticky top-0 z-20 bg-ink/95">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-4">
          <a href="#" className="text-lg font-bold">
            <span className="text-sky">&lt;/&gt;</span> {me.name}
          </a>
          <nav aria-label="Primary" className="flex gap-4 overflow-x-auto py-1 text-sm sm:gap-7">
            {nav.map(([t, id]) => (
              <a key={id} href={`#${id}`} className="hover:text-sky">
                {t}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main>
        <Hero />
        <section id="about" className="bg-slab">
          <div className="wrap grid gap-10 md:grid-cols-2">
            <Reveal>
              <h2>I turn business processes into reliable software</h2>
            </Reveal>
            <Reveal delay={0.08} className="text-mist">
              <p>I build and support database-driven applications, integrate REST APIs, control access by role and keep business data accurate across sales, inventory and records.</p>
              <p className="my-4">B.Sc. in Computer Science, Njala University, January 2023.</p>
              {me.cv && (
                <a href={me.cv} download={me.cvFilename} className="more text-white">
                  <DownloadIcon />
                  <span>Download CV</span>
                </a>
              )}
            </Reveal>
          </div>
          <Reveal delay={0.12} className="wrap mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-10 font-semibold">
            <span className="text-sm text-mist">Where I’ve worked</span>
            <span>Innovation SL</span>
            <span>AmSoft Technologies</span>
            <span>MBSSE</span>
          </Reveal>
        </section>

        <section id="skills">
          <div className="wrap">
            <Reveal>
              <h2 className="mb-10">My skills</h2>
            </Reveal>
            <StaggerGroup>
              <dl>
                {skills.map(([k, v]) => (
                  <StaggerItem
                    key={k}
                    className="grid gap-2 border-t border-white/10 py-6 md:grid-cols-[14rem_1fr]"
                  >
                    <dt className="text-xl font-semibold">{k}</dt>
                    <dd className="text-mist">{v}</dd>
                  </StaggerItem>
                ))}
              </dl>
            </StaggerGroup>
          </div>
        </section>

        <section id="work" className="bg-slab">
          <div className="wrap">
            <Reveal>
              <h2 className="mb-10">Selected projects</h2>
            </Reveal>
            <StaggerGroup className="grid gap-x-10 gap-y-12 md:grid-cols-2">
              {projects.map((p) => (
                <StaggerItem key={p.name}>
                  {p.url ? (
                    <article className="h-full">
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block h-full border-t-2 border-blue pt-6 hover:border-sky focus-visible:border-sky"
                      >
                        <h3 className="text-2xl font-semibold group-hover:text-sky group-focus-visible:text-sky">
                          {p.name}
                        </h3>
                        <p className="mt-3 text-mist">{p.text}</p>
                        <p className="mt-3 text-sm text-sky">{p.stack}</p>
                        <span className="more mt-3 text-white group-hover:border-sky group-focus-visible:border-sky">
                          <span>Visit website</span>
                          <span aria-hidden="true">↗</span>
                        </span>
                      </a>
                    </article>
                  ) : (
                    <article className="border-t-2 border-blue pt-6">
                      <h3 className="text-2xl font-semibold">{p.name}</h3>
                      <p className="mt-3 text-mist">{p.text}</p>
                      <p className="mt-3 text-sm text-sky">{p.stack}</p>
                    </article>
                  )}
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        <section id="experience">
          <div className="wrap">
            <Reveal>
              <h2 className="mb-10">Experience</h2>
            </Reveal>
            <StaggerGroup>
              <ExperienceTimeline>
                {experience.map((e) => (
                  <StaggerItem key={e.org} as="li">
                    <h3 className="text-xl font-semibold">{e.role}</h3>
                    <p className="text-sky">{e.org}{e.date && `, ${e.date}`}</p>
                    <p className="mt-2 text-mist">{e.text}</p>
                  </StaggerItem>
                ))}
              </ExperienceTimeline>
            </StaggerGroup>
          </div>
        </section>

        <section id="contact" className="bg-blue">
          <div className="wrap">
            <Reveal>
              <h2>Have a system to build or fix?</h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="my-5">Tell me what you’re working on.</p>
              <a
                href={`mailto:${me.email}?subject=Project enquiry`}
                className="btn-light bg-white text-ink"
              >
                Email me
              </a>
              <p className="mt-4 break-all">{me.email}</p>
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="wrap flex justify-between py-8 text-sm text-mist">
        <span>© {new Date().getFullYear()} {me.name}</span>
        <a href={me.github} className="hover:text-sky">GitHub</a>
      </footer>
    </>
  );
}
