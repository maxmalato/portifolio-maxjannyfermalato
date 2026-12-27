import { t } from "../i18n";

const paragraphClass =
  "indent-8 text-justify lg:indent-0 first-letter:text-2xl first-letter:font-bold first-letter:text-brand";

const AboutMe = () => {
  return (
    <section className="pt-24" id="aboutMe">
      <h2 className="font-bold text-5xl drop-shadow-md text-center lg:text-left">
        {t.about.title}
      </h2>

      <div className="transition hover:border-brand lg:border-l-4 lg:pl-4 flex flex-col gap-3 mt-5">
        {t.about.paragraphs.map((paragraph) => (
          <p key={paragraph} className={paragraphClass}>
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
};

export default AboutMe;
