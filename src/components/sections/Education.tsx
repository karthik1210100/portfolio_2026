import { ArrowUpRight } from "lucide-react";
import { resume } from "@/data/resume";
import { Reveal } from "@/components/ui/Reveal";

export function Education() {
  const { education, certifications } = resume;
  return (
    <section id="education" className="band" aria-labelledby="education-title">
      <div className="wrap">
        <h2 id="education-title" className="headline">
          Education<span>.</span>
        </h2>
        <ul className="credentials">
          {education.map((item) => (
            <Reveal as="li" key={item.degree}>
              <p className="eyebrow">Degree · {item.year}</p>
              <h3>{item.degree}</h3>
              <p>{item.institution}</p>
            </Reveal>
          ))}
          {certifications.map((item) => (
            <Reveal as="li" key={item.title}>
              <p className="eyebrow">Certificate · {item.year}</p>
              <h3>
                {item.href ? (
                  <a className="text-link" href={item.href} target="_blank" rel="noreferrer noopener">
                    {item.title} <ArrowUpRight size={17} className="inline" aria-hidden />
                    <span className="sr-only">(opens the certificate)</span>
                  </a>
                ) : (
                  item.title
                )}
              </h3>
              <p>{item.issuer}</p>
              {item.note && <p className="mt-1.5 text-sm">{item.note}</p>}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
