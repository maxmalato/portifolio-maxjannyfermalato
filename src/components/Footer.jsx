import { t } from "../i18n";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="italic text-center text-sm mt-10 py-4 border-t-2 border-slate-200 dark:border-slate-600">
      <p>{t.footer.copyright(currentYear)}</p>
    </footer>
  );
};

export default Footer;
