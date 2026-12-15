import { useEffect, useRef } from "react";
import { EclipseLastFrontierLandingPage } from "../shaders/aura-weekly-november-2026/EclipseLastFrontierLandingPage";
import "@designcodeio/threeui/style.css";

export default function EclipseScene() {
  const sceneRef = useRef(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const frame = scene?.querySelector("iframe");
    if (!scene || !frame) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerInput = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frameRequest = 0;
    let pointerFrameRequest = 0;
    let pendingPointer = null;
    let lastPaused = null;
    let isVisible = true;

    const syncScene = () => {
      frameRequest = 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      const paused = reducedMotion.matches || document.hidden || !isVisible;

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

    const handlePointerMove = (event) => {
      if (reducedMotion.matches || !pointerInput.matches) return;
      pendingPointer = { x: event.clientX, y: event.clientY };
      if (pointerFrameRequest) return;
      pointerFrameRequest = window.requestAnimationFrame(() => {
        pointerFrameRequest = 0;
        if (!pendingPointer || reducedMotion.matches || !pointerInput.matches) return;
        const offsetX = (pendingPointer.x / window.innerWidth - 0.5) * 8;
        const offsetY = (pendingPointer.y / window.innerHeight - 0.5) * 8;
        scene.style.setProperty("--parallax-x", `${offsetX.toFixed(1)}px`);
        scene.style.setProperty("--parallax-y", `${offsetY.toFixed(1)}px`);
      });
    };

    const resetParallax = () => {
      pendingPointer = null;
      if (pointerFrameRequest) {
        window.cancelAnimationFrame(pointerFrameRequest);
        pointerFrameRequest = 0;
      }
      scene.style.removeProperty("--parallax-x");
      scene.style.removeProperty("--parallax-y");
    };

    const handleMotionPreferenceChange = () => {
      if (reducedMotion.matches) resetParallax();
      scheduleSync();
    };

    const scheduleSync = () => {
      if (!frameRequest) frameRequest = window.requestAnimationFrame(syncScene);
    };

    const handleFrameLoad = () => {
      lastPaused = null;
      scheduleSync();
    };
    const visibilityObserver = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
          isVisible = entry.isIntersecting && entry.intersectionRatio > 0;
          scheduleSync();
        }, { threshold: 0 })
      : null;

    frame.addEventListener("load", handleFrameLoad);
    visibilityObserver?.observe(scene);
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync);
    document.addEventListener("visibilitychange", scheduleSync);
    if (pointerInput.matches) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("pointerleave", resetParallax);
    }
    if (reducedMotion.addEventListener) {
      reducedMotion.addEventListener("change", handleMotionPreferenceChange);
    } else {
      reducedMotion.addListener(handleMotionPreferenceChange);
    }
    scheduleSync();

    return () => {
      frame.removeEventListener("load", handleFrameLoad);
      visibilityObserver?.disconnect();
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      document.removeEventListener("visibilitychange", scheduleSync);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", resetParallax);
      if (reducedMotion.removeEventListener) {
        reducedMotion.removeEventListener("change", handleMotionPreferenceChange);
      } else {
        reducedMotion.removeListener(handleMotionPreferenceChange);
      }
      if (frameRequest) window.cancelAnimationFrame(frameRequest);
      if (pointerFrameRequest) window.cancelAnimationFrame(pointerFrameRequest);
      resetParallax();
    };
  }, []);

  return (
    <div className="eclipse-scene" ref={sceneRef} aria-hidden="true">
      <EclipseLastFrontierLandingPage style={{ width: "100%", height: "100%" }} />
    </div>
  );
}