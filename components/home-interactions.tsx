"use client";

import { useEffect } from "react";

export function HomeInteractions() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const revealAll = () => targets.forEach((target) => target.classList.add("is-visible"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) revealAll();
    else {
      document.documentElement.classList.add("has-scroll-motion");
      const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
      }), { threshold: 0.14, rootMargin: "0px 0px -38px 0px" });
      targets.forEach((target) => observer.observe(target));
      return () => observer.disconnect();
    }
  }, []);

  useEffect(() => {
    const video = document.querySelector<HTMLVideoElement>(".hero .section-background-video");
    if (!video) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dataSaver = connection?.saveData || connection?.effectiveType === "slow-2g" || connection?.effectiveType === "2g";
    if (reducedMotion || dataSaver) { video.hidden = true; return; }
    void video.play().catch(() => { video.hidden = true; });
    return () => video.pause();
  }, []);

  useEffect(() => {
    const goals = document.querySelector<HTMLElement>("#goal-videos");
    if (!goals) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const paintOnScroll = () => {
      if (reducedMotion) { goals.style.setProperty("--paint-progress", "1"); return; }
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const bounds = goals.getBoundingClientRect();
        const start = window.innerHeight * 0.72;
        const end = -bounds.height * 0.18;
        const progress = Math.max(0, Math.min(1, (start - bounds.top) / (start - end)));
        goals.style.setProperty("--paint-progress", progress.toFixed(3));
      });
    };
    paintOnScroll();
    window.addEventListener("scroll", paintOnScroll, { passive: true });
    window.addEventListener("resize", paintOnScroll);
    return () => { window.removeEventListener("scroll", paintOnScroll); window.removeEventListener("resize", paintOnScroll); if (frame) window.cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".hero-header");
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".hero, .job-discovery-section, #goal-videos, .site-footer-final"));
    if (!header || !sections.length) return;
    let frame = 0;
    const updateHeaderTheme = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const marker = Math.min(120, window.innerHeight * 0.18);
        const current = sections.find((section) => { const bounds = section.getBoundingClientRect(); return bounds.top <= marker && bounds.bottom > marker; }) ?? sections[0];
        header.dataset.theme = current.id || (current.classList.contains("site-footer-final") ? "footer" : current.classList.contains("job-discovery-section") ? "jobs-discovery" : "hero");
      });
    };
    updateHeaderTheme();
    window.addEventListener("scroll", updateHeaderTheme, { passive: true });
    window.addEventListener("resize", updateHeaderTheme);
    return () => { window.removeEventListener("scroll", updateHeaderTheme); window.removeEventListener("resize", updateHeaderTheme); if (frame) window.cancelAnimationFrame(frame); };
  }, []);

  return null;
}
