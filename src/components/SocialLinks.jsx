import { socialLinks } from "../data/socialLinks";
import { t } from "../i18n";

const SocialLinks = () => {
  return (
    <section aria-label={t.links.sectionLabel} className="my-8">
      <div className="flex flex-wrap gap-3 justify-center">
        <a
          className="p-2 bg-brand rounded-lg text-white text-lg font-semibold hover:bg-orange-500"
          href={t.links.resumeFile}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.links.resume}
        </a>
        <a
          className="p-2 rounded-lg border-2 border-orange-700 text-orange-700 text-lg font-semibold hover:bg-orange-50 dark:border-orange-300 dark:text-orange-300 dark:hover:bg-slate-600"
          href="#contact"
        >
          {t.contact.cta}
        </a>
      </div>
      <div className="flex gap-5 justify-center pt-4 mt-2">
        {socialLinks.map(({ label, href, icon, color }) => {
          const isExternal = href.startsWith("http");

          return (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
            >
              <i className={`${icon} bx-md bx-tada-hover ${color}`}></i>
            </a>
          );
        })}
      </div>
    </section>
  );
};

export default SocialLinks;
