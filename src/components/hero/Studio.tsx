import { useEffect, useRef, useState } from "react";
import studioImage from "@/assets/studio.webp";
import { useTheme } from "@/hooks/useTheme";
import type { StudioScene } from "@/components/hero/scene";

/**
 * The desk in the hero. Everyone gets a still image first; on wider screens
 * the 3D scene is loaded on demand and takes its place. Phones, data-saver
 * visitors and browsers without WebGL keep the image.
 */
export function Studio() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [scene, setScene] = useState<StudioScene | null>(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 761px)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    let current: StudioScene | null = null;
    let run = 0;

    const mount = async () => {
      const id = ++run;
      current?.dispose();
      current = null;
      setScene(null);
      if (!wide.matches || saveData) return;
      try {
        const { mountStudio } = await import("@/components/hero/scene");
        if (id !== run || !canvas.current) return;
        current = mountStudio(canvas.current);
        setScene(current);
      } catch {
        /* no WebGL, or the chunk did not load: the still image stays */
      }
    };

    void mount();
    wide.addEventListener("change", mount);
    return () => {
      run++;
      current?.dispose();
      wide.removeEventListener("change", mount);
    };
  }, []);

  useEffect(() => scene?.setNight(theme === "dark"), [scene, theme]);

  return (
    <div className="studio">
      <a className="studio-view" href="#projects" aria-label="See the projects on the workstation">
        <img
          src={studioImage}
          width={1200}
          height={960}
          alt="Desk with a code editor on the monitor, a keyboard, a plant and a lamp"
          data-ready={!scene}
        />
        <canvas ref={canvas} data-ready={!!scene} aria-hidden />
      </a>
      <button type="button" className="lamp-switch" onClick={toggleTheme} aria-label="Desk lamp" aria-pressed={theme === "dark"} title="Switch the desk lamp" />
    </div>
  );
}
