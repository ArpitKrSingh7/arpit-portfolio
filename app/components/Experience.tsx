import { experience, personal } from "../lib/data";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="divide-y divide-white/10 border-y border-white/10">
        {experience.map((job) => (
          <div
            key={job.company}
            className="grid gap-x-10 gap-y-3 py-8 md:grid-cols-[200px_1fr]"
          >
            <div className="text-sm leading-relaxed text-white/60">
              <p>{job.period}</p>
              <p>{job.location}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">{job.role}</h3>
              <p className="mt-0.5 text-cyan-300">{job.company}</p>
              <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-4 text-[15px] leading-relaxed text-white/70 marker:text-white/30">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
        <div className="grid gap-x-10 gap-y-3 py-8 md:grid-cols-[200px_1fr]">
          <div className="text-sm leading-relaxed text-white/60">
            <p>{personal.education.graduation}</p>
            <p>CGPA {personal.education.cgpa}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">
              {personal.education.degree}
            </h3>
            <p className="mt-0.5 text-cyan-300">{personal.education.school}</p>
            <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-4 text-[15px] leading-relaxed text-white/70 marker:text-white/30">
              {personal.achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
