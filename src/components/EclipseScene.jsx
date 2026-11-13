import { useEffect, useRef } from "react";
import { EclipseLastFrontierLandingPage } from "../shaders/aura-weekly-november-2026/EclipseLastFrontierLandingPage";
import "@designcodeio/threeui/style.css";

export default function EclipseScene() {
  const sceneRef = useRef(null);

  useEffect(() => {
    const frame = sceneRef.current?.querySelector("iframe");
    if (!frame) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameRequest = 0;
    let lastPaused = null;

    const syncScene = () => {
      frameRequest = 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      const paused = reducedMotion.matches || document.hidden;

      frame.contentWindow?.postMessage(
        { type: "portfolio-scene-scroll", progress },
        window.location.origin,
      );
      if (paused !== lastPaused) {
        frame.contentWindow?.postMessage(
          { type: "aura-preview-performance-mode", paused },
          window.location.origin,
        );
        lastPaused = paused;
      }
    };

    const scheduleSync = () => {
      if (!frameRequest) frameRequest = window.requestAnimationFrame(syncScene);
    };

    const handleFrameLoad = () => {
      lastPaused = null;
      scheduleSync();
    };

    frame.addEventListener("load", handleFrameLoad);
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync);
    document.addEventListener("visibilitychange", scheduleSync);
    if (reducedMotion.addEventListener) {
      reducedMotion.addEventListener("change", scheduleSync);
    } else {
      reducedMotion.addListener(scheduleSync);
    }
    scheduleSync();

    return () => {
      frame.removeEventListener("load", handleFrameLoad);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      document.removeEventListener("visibilitychange", scheduleSync);
      if (reducedMotion.removeEventListener) {
        reducedMotion.removeEventListener("change", scheduleSync);
      } else {
        reducedMotion.removeListener(scheduleSync);
      }
      if (frameRequest) window.cancelAnimationFrame(frameRequest);
    };
  }, []);

  return (
    <div className="eclipse-scene" ref={sceneRef} aria-hidden="true">
      <EclipseLastFrontierLandingPage style={{ width: "100%", height: "100%" }} />
    </div>
  );
}