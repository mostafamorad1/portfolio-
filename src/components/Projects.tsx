"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useThemeLanguage } from "@/context/ThemeLanguageContext";
import { Project } from "@/data/portfolioData";
import {
  FolderGit2,
  Cpu,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  User2,
  Target,
  TrendingUp,
  Sparkles,
  Maximize2,
  X,
} from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
    </svg>
  );
}

interface LightboxState {
  project: Project;
  slideIndex: number;
}

export default function Projects() {
  const { content, isRtl } = useThemeLanguage();
  const projects = content.projects;
  const labels = projects.labels;

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [activeSlides, setActiveSlides] = useState<Record<string, number>>({});
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const getProjectSlides = (project: Project) => {
    if (project.gallery && project.gallery.length > 0) {
      return project.gallery;
    }
    return [{ src: project.image, label: project.title }];
  };

  const setSlide = (projectId: string, idx: number) => {
    setActiveSlides((prev) => ({ ...prev, [projectId]: idx }));
  };

  const stepSlide = useCallback((project: Project, delta: number) => {
    const slides = project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ src: project.image, label: project.title }];
    if (slides.length <= 1) return;
    setActiveSlides((prev) => {
      const curr = prev[project.id] ?? 0;
      const next = (curr + delta + slides.length) % slides.length;
      return { ...prev, [project.id]: next };
    });
  }, []);

  const stepLightbox = useCallback((delta: number) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const slides = prev.project.gallery && prev.project.gallery.length > 0
        ? prev.project.gallery
        : [{ src: prev.project.image, label: prev.project.title }];
      if (slides.length <= 1) return prev;
      const next = (prev.slideIndex + delta + slides.length) % slides.length;
      return { ...prev, slideIndex: next };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
      } else if (e.key === "ArrowLeft") {
        stepLightbox(isRtl ? 1 : -1);
      } else if (e.key === "ArrowRight") {
        stepLightbox(isRtl ? -1 : 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightbox, isRtl, stepLightbox]);

  return (
    <section id="projects" className="py-20 md:py-28 relative bg-transparent scroll-mt-20 md:scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-200 dark:bg-slate-800 text-yellow-600 dark:text-yellow-400 border border-yellow-500/30 dark:border-yellow-400/30 mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>{projects.title}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {projects.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-400">
            {projects.subtitle}
          </p>
        </div>

        {/* Balanced Bento Grid: Flagship spans full width on desktop, supporting projects pair cleanly 2-up */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.items.map((project, index) => {
            const isFeatured = index === 0;
            const isExpanded = !!expandedIds[project.id];
            const slides = getProjectSlides(project);
            const activeIdx = activeSlides[project.id] ?? 0;
            const currentSlide = slides[activeIdx] ?? slides[0];
            const hasGallery = slides.length > 1;
            const maxTools = isExpanded ? project.tools.length : isFeatured ? 8 : 6;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md overflow-hidden hover:shadow-xl transition-all ${
                  isFeatured
                    ? "lg:col-span-2 grid grid-cols-1 lg:grid-cols-12"
                    : "lg:col-span-1 flex flex-col"
                }`}
              >
                {/* Visual / Media Column */}
                <div
                  className={
                    isFeatured
                      ? "lg:col-span-7 flex flex-col justify-center bg-slate-50/90 dark:bg-slate-950/60 border-b lg:border-b-0 lg:border-e border-slate-200 dark:border-slate-800 p-4 sm:p-6 gap-4"
                      : "relative w-full h-52 sm:h-60 bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden group"
                  }
                >
                  {isFeatured ? (
                    <>
                      {/* Flagship Interactive Stage */}
                      <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm group">
                        <Image
                          src={currentSlide.src}
                          alt={`${project.title} — ${currentSlide.label}`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          onClick={() => setLightbox({ project, slideIndex: activeIdx })}
                          className="object-contain p-1 sm:p-1.5 cursor-zoom-in transition-transform duration-500 group-hover:scale-[1.015]"
                        />

                        {/* Prev / Next arrows for gallery */}
                        {hasGallery && (
                          <>
                            <button
                              type="button"
                              onClick={() => stepSlide(project, -1)}
                              aria-label="Previous slide"
                              className="absolute top-1/2 -translate-y-1/2 start-2.5 inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-900/75 text-white backdrop-blur-sm border border-slate-700/80 hover:bg-yellow-400 hover:text-slate-900 transition-colors cursor-pointer z-10 opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                            >
                              {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                            </button>
                            <button
                              type="button"
                              onClick={() => stepSlide(project, 1)}
                              aria-label="Next slide"
                              className="absolute top-1/2 -translate-y-1/2 end-2.5 inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-900/75 text-white backdrop-blur-sm border border-slate-700/80 hover:bg-yellow-400 hover:text-slate-900 transition-colors cursor-pointer z-10 opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                            >
                              {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                            </button>
                          </>
                        )}
                      </div>

                      {/* Gallery Tab Switcher + Unobstructed Expand Control */}
                      {hasGallery && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          {slides.map((slide, sIdx) => {
                            const isActive = sIdx === activeIdx;
                            return (
                              <button
                                key={slide.src}
                                type="button"
                                onClick={() => setSlide(project.id, sIdx)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                                  isActive
                                    ? "bg-slate-900 dark:bg-yellow-400 text-white dark:text-slate-950 border-slate-900 dark:border-yellow-400 shadow-sm"
                                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700/80 hover:border-cyan-500/60 hover:text-slate-900 dark:hover:text-white"
                                }`}
                              >
                                {slide.label}
                              </button>
                            );
                          })}
                          <button
                            type="button"
                            onClick={() => setLightbox({ project, slideIndex: activeIdx })}
                            aria-label={labels.expandImage}
                            title={labels.expandImage}
                            className="ms-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/80 hover:border-yellow-400 hover:text-slate-900 dark:hover:text-yellow-300 transition-colors cursor-pointer"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">{labels.expandImage}</span>
                          </button>
                        </div>
                      )}

                      {/* Quantified Highlights Strip */}
                      {project.highlights && project.highlights.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                          {project.highlights.map((metric) => (
                            <div
                              key={metric.label}
                              className="rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 px-3.5 py-2.5 text-center shadow-sm"
                            >
                              <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white font-mono tracking-tight">
                                {metric.value}
                              </div>
                              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                                {metric.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        onClick={() => setLightbox({ project, slideIndex: 0 })}
                        className={`${
                          project.id === "gen-academy-web"
                            ? "object-contain p-3 sm:p-5"
                            : "object-cover object-top"
                        } w-full h-full cursor-zoom-in group-hover:scale-105 transition-transform duration-500`}
                      />
                      <button
                        type="button"
                        onClick={() => setLightbox({ project, slideIndex: 0 })}
                        aria-label={labels.expandImage}
                        title={labels.expandImage}
                        className="absolute top-3.5 start-3.5 inline-flex items-center justify-center w-9 h-9 rounded-full bg-slate-900/75 text-white backdrop-blur-sm border border-slate-700 hover:bg-yellow-400 hover:text-slate-900 transition-colors cursor-pointer z-10 opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${labels.visitProject}: ${project.title}`}
                          className="absolute top-3.5 end-3.5 inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-900/80 text-white backdrop-blur-sm border border-slate-700 hover:bg-yellow-400 hover:text-slate-900 transition-colors z-10"
                        >
                          <ArrowUpRight className="w-5 h-5" />
                        </a>
                      )}
                    </>
                  )}
                </div>

                {/* Content Column */}
                <div
                  className={`p-6 sm:p-8 flex flex-col flex-grow gap-4 ${
                    isFeatured ? "lg:col-span-5" : ""
                  }`}
                >
                  <div>
                    {/* Flagship + Role Badge */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      {isFeatured && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-yellow-400/15 text-yellow-700 dark:text-yellow-300 border border-yellow-500/30">
                          <Sparkles className="w-3 h-3" />
                          <span>{labels.featuredBadge}</span>
                        </span>
                      )}
                      <div className="flex items-center gap-1.5">
                        <User2 className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" />
                        <span className="text-xs font-bold text-cyan-700 dark:text-cyan-400 uppercase tracking-wider">
                          {project.role}
                        </span>
                      </div>
                    </div>

                    <h3
                      className={`font-bold text-slate-900 dark:text-white mb-2 leading-snug ${
                        isFeatured ? "text-2xl sm:text-3xl" : "text-xl"
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-yellow-700 dark:text-yellow-400 mb-4 leading-relaxed">
                      {project.tagline}
                    </p>

                    <div className="space-y-3 mb-4">
                      <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50">
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          <Cpu className="w-3.5 h-3.5 text-yellow-600 dark:text-yellow-400 shrink-0" />
                          <span>{labels.solution}</span>
                        </div>
                        <p
                          className={`text-sm text-slate-600 dark:text-slate-400 leading-relaxed ${
                            isExpanded ? "" : "line-clamp-4"
                          }`}
                        >
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    {/* Expandable Details (Inline on regular cards and mobile featured) */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className={`overflow-hidden ${isFeatured ? "lg:hidden" : ""}`}
                        >
                          <div className="space-y-3 mb-4">
                            {/* Problem */}
                            <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50">
                              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                                <Target className="w-3.5 h-3.5 text-red-500 dark:text-red-400 shrink-0" />
                                <span>{labels.problem}</span>
                              </div>
                              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                {project.problem}
                              </p>
                            </div>

                            {/* Result */}
                            <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50">
                              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                                <TrendingUp className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                <span>{labels.result}</span>
                              </div>
                              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                {project.result}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* View Details Toggle */}
                    <button
                      type="button"
                      onClick={() => toggleExpand(project.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors mt-1 cursor-pointer"
                    >
                      <span>{isExpanded ? labels.showLess : labels.viewDetails}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Action Links (Demo Video / GitHub / Live Site) */}
                  {(project.demoVideo || project.github || project.link) && (
                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      {project.demoVideo && (
                        <a
                          href={project.demoVideo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-500 text-white shadow-sm transition-colors"
                        >
                          <YoutubeIcon className="w-4 h-4 shrink-0" />
                          <span>{labels.watchDemo}</span>
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white border border-slate-700/80 transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5 shrink-0" />
                          <span>{labels.viewCode}</span>
                        </a>
                      )}
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-yellow-400 hover:bg-yellow-300 text-slate-950 transition-colors"
                        >
                          <span>{labels.visitProject}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      )}
                    </div>
                  )}

                  {/* Tech Stack */}
                  <div className="border-t border-slate-200 dark:border-slate-800 pt-4 mt-auto">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tools.slice(0, maxTools).map((tool, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                        >
                          {tool}
                        </span>
                      ))}
                      {project.tools.length > maxTools && (
                        <button
                          type="button"
                          onClick={() => toggleExpand(project.id)}
                          className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-cyan-700 dark:text-cyan-400 border border-slate-200 dark:border-slate-700 hover:border-cyan-500/60 transition-colors cursor-pointer"
                        >
                          +{project.tools.length - maxTools}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Full-Width Expanded Case Study Drawer on Desktop for Flagship Card */}
                {isFeatured && (
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="hidden lg:block lg:col-span-12 overflow-hidden border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40"
                      >
                        <div className="grid grid-cols-2 gap-5 p-6 sm:p-8">
                          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
                            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                              <Target className="w-4 h-4 text-red-500 dark:text-red-400 shrink-0" />
                              <span>{labels.problem}</span>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                              {project.problem}
                            </p>
                          </div>

                          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
                            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                              <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                              <span>{labels.result}</span>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                              {project.result}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Visual Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (() => {
          const modalSlides = getProjectSlides(lightbox.project);
          const current = modalSlides[lightbox.slideIndex] ?? modalSlides[0];
          const multiple = modalSlides.length > 1;

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightbox(null)}
              className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
              role="dialog"
              aria-modal="true"
              aria-label={lightbox.project.title}
            >
              <motion.div
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-6xl rounded-3xl bg-slate-900 border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
              >
                {/* Modal Top Bar */}
                <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-800 bg-slate-950/80">
                  <div className="min-w-0">
                    <h4 className="text-sm sm:text-base font-bold text-white truncate">
                      {lightbox.project.title}
                    </h4>
                    <p className="text-xs text-slate-400 truncate">
                      {current.label}
                      {multiple ? ` (${lightbox.slideIndex + 1} / ${modalSlides.length})` : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightbox(null)}
                    aria-label="Close modal"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-slate-800 text-slate-300 hover:bg-yellow-400 hover:text-slate-950 transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Image Container */}
                <div className="relative w-full h-[65vh] sm:h-[72vh] bg-slate-950 flex items-center justify-center">
                  <Image
                    src={current.src}
                    alt={`${lightbox.project.title} — ${current.label}`}
                    fill
                    sizes="95vw"
                    className="object-contain p-2 sm:p-4"
                  />

                  {multiple && (
                    <>
                      <button
                        type="button"
                        onClick={() => stepLightbox(-1)}
                        aria-label="Previous visual"
                        className="absolute start-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-900/85 text-white border border-slate-700 hover:bg-yellow-400 hover:text-slate-950 transition-colors cursor-pointer"
                      >
                        {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => stepLightbox(1)}
                        aria-label="Next visual"
                        className="absolute end-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-900/85 text-white border border-slate-700 hover:bg-yellow-400 hover:text-slate-950 transition-colors cursor-pointer"
                      >
                        {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                      </button>
                    </>
                  )}
                </div>

                {/* Modal Thumbnails / Slide Selector */}
                {multiple && (
                  <div className="flex flex-wrap items-center justify-center gap-2 px-4 py-3 border-t border-slate-800 bg-slate-950/90">
                    {modalSlides.map((slide, sIdx) => (
                      <button
                        key={slide.src}
                        type="button"
                        onClick={() => setLightbox({ project: lightbox.project, slideIndex: sIdx })}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          sIdx === lightbox.slideIndex
                            ? "bg-yellow-400 text-slate-950"
                            : "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
                        }`}
                      >
                        {slide.label}
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </section>
  );
}
