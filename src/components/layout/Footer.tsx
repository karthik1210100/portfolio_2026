import { resume } from "@/data/resume";
import { Socials } from "@/components/ui/Socials";
import { OPEN_PALETTE_EVENT } from "@/components/layout/Navbar";

export function Footer() {
  const { profile } = resume;
  const base = import.meta.env.BASE_URL;
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-row">
          <div className="footer-credit">
            <span className="mark footer-mark" aria-hidden>
              KS<span>.</span>
            </span>
            <p>
              Designed and built by
              <strong>{profile.name}</strong>
            </p>
          </div>
          <Socials show={["github", "linkedin", "whatsapp"]} label="Profiles" />
        </div>
        <p className="footer-fine">
          © {new Date().getFullYear()} {profile.name} ·{" "}
          <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}>
            Command menu (Ctrl K)
          </button>{" "}
          · For agents:{" "}
          <a className="text-link" href={`${base}llms.txt`}>
            llms.txt
          </a>
          ,{" "}
          <a className="text-link" href={`${base}resume.json`}>
            resume.json
          </a>
        </p>
      </div>
    </footer>
  );
}
