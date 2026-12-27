import { education, experience } from "../data/experience";
import { t } from "../i18n";

const DateRange = ({ start, end }) => (
  <p className="text-sm text-slate-600 whitespace-nowrap dark:text-slate-300">
    <time dateTime={start}>{t.experience.formatMonth(start)}</time>
    {" – "}
    {end ? <time dateTime={end}>{t.experience.formatMonth(end)}</time> : t.experience.present}
  </p>
);

const Role = ({ id, start, end, techs, showDates }) => {
  const { title, bullets } = t.experience.roles[id];

  return (
    <div className="mt-4">
      <div className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
        <h4 className="text-lg font-semibold">{title}</h4>
        {showDates && <DateRange start={start} end={end} />}
      </div>
      <ul className="mt-2 flex flex-col gap-1 list-disc pl-5 marker:text-brand">
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      {techs.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Stack">
          {techs.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-brand px-2 py-0.5 text-xs font-medium"
            >
              {tech}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const Experience = () => {
  return (
    <section className="pt-24" id="experience">
      <h2 className="font-bold text-5xl drop-shadow-md text-center lg:text-left">
        {t.experience.title}
      </h2>

      <ol className="mt-8 ml-2 flex flex-col gap-10 border-l-4 border-slate-200 text-left transition-colors hover:border-brand lg:ml-0 dark:border-slate-500">
        {experience.map(({ id, company, legalName, start, end, roles }) => {
          const note = t.experience.companyNotes[id];

          return (
            <li key={id} className="relative pl-6">
              <span
                aria-hidden="true"
                className="absolute -left-2.5 top-2 size-4 rounded-full bg-brand ring-4 ring-white dark:ring-slate-700"
              ></span>
              <div className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-2xl font-bold">
                  {company}
                  {legalName && (
                    <span className="ml-2 text-base font-normal text-slate-600 dark:text-slate-300">
                      ({legalName})
                    </span>
                  )}
                </h3>
                <DateRange start={start} end={end} />
              </div>
              {note && (
                <p className="text-sm font-semibold text-orange-700 dark:text-orange-300">{note}</p>
              )}

              {roles.map((role) => (
                <Role key={role.id} {...role} showDates={roles.length > 1} />
              ))}
            </li>
          );
        })}
      </ol>

      <h3 className="mt-12 text-3xl font-bold text-center lg:text-left">
        {t.experience.educationTitle}
      </h3>
      <ul className="mt-4 flex flex-col gap-3 text-left">
        {education.map(({ id, start, end }) => {
          const { degree, school } = t.experience.education[id];

          return (
            <li
              key={id}
              className="flex flex-col gap-x-4 rounded-lg bg-slate-100 p-3 sm:flex-row sm:items-baseline sm:justify-between dark:bg-slate-600"
            >
              <p>
                <span className="font-semibold">{degree}</span>
                <span className="text-slate-600 dark:text-slate-300"> — {school}</span>
              </p>
              <DateRange start={start} end={end} />
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Experience;
