import Reveal from '../components/Reveal.jsx';

const entries = [
  {
    id: 'degree',
    year: '2020 — 2024',
    title: 'B.Sc. Computer Science, First Class',
    place: 'Akwa Ibom State University',
    tag: 'Education',
    text: 'Graduated with First Class Honours and a CGPA of 4.6 out of 5.0.',
  },
  {
    id: 'africinnovate',
    year: '2025',
    title: 'Blockchain Instructor',
    place: 'AfricInnovate',
    tag: 'Volunteer',
    text: 'I taught students Solidity and blockchain in live classes. We covered the basics, wrote smart contracts together, and deployed them with Remix.',
    links: [
      { label: 'Watch bootcamp day 6', href: 'https://www.youtube.com/watch?v=zYPTjuMsbCg' },
      { label: 'Watch bootcamp day 7', href: 'https://www.youtube.com/watch?v=Q6u3slCAMVw' },
    ],
  },
  {
    id: 'gdsc',
    year: '2024 — 2025',
    title: 'Google Developer Student Clubs Lead',
    place: 'Akwa Ibom State University',
    tag: 'Volunteer',
    text: 'Brought students into Google developer programs, ran workshops, and mentored students on campus.',
  },
  {
    id: 'director-of-software',
    year: '2024 — 2025',
    title: 'Director of Software',
    place: 'Department of Computer Science, Akwa Ibom State University',
    tag: 'Volunteer',
    text: 'Led software projects in the department and worked with student developers to deliver them.',
  },
];

export default function Education() {
  return (
    <section className="py-14 max-sm:py-12" id="education">
      <div className="max-w-[1280px] mx-auto px-10 max-sm:px-6">
        <Reveal>
          <p className="text-sm text-muted mb-6">Education and volunteering</p>
          <h2 className="text-[clamp(28px,3.2vw,32px)] font-medium tracking-tight leading-tight mb-12">
            Learning, and giving back.
          </h2>
        </Reveal>

        <div className="flex flex-col border-t border-line">
          {entries.map((item, i) => (
            <Reveal key={item.id} delay={i * 60} className="border-b border-line">
              <div className="grid grid-cols-[120px_1fr] gap-8 py-6 items-baseline max-md:grid-cols-[72px_1fr] max-md:gap-4 max-sm:grid-cols-1 max-sm:gap-2">
                <span className="text-sm text-muted">{item.year}</span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-1">
                    <h3 className="text-xl font-medium tracking-tight max-sm:text-lg">{item.title}</h3>
                    <span className="text-[12px] text-muted border border-line rounded-full px-2.5 py-0.5">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-[15px] text-ink mb-2">{item.place}</p>
                  <p className="text-[15px] text-muted leading-relaxed max-w-[60ch]">{item.text}</p>
                  {item.links ? (
                    <div className="flex flex-wrap gap-x-6 gap-y-2 mt-3">
                      {item.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[14px] font-medium text-ink hover:opacity-70 transition-opacity duration-250"
                        >
                          {link.label} ↗
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
