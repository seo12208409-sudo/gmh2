"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import brandingProjects from "@/data/brandingProjects.json";
import "@/styles/branding.css";

const INDUSTRIES = [
  { value: "education", label: "Education" },
  { value: "real-estate", label: "Real Estate" },
  { value: "hospitality", label: "Hospitality" },
];

const SERVICES = [
  { value: "branding", label: "Branding" },
  { value: "campaign", label: "Campaign" },
  { value: "event-design", label: "Event Design" },
  { value: "logo", label: "Logo" },
  { value: "packaging", label: "Packaging" },
  { value: "presentation", label: "Presentation" },
  { value: "publication", label: "Publication" },
  { value: "socialmedia-growth", label: "Social Media Growth" },
  { value: "ui-ux", label: "UI/UX" },
  { value: "video-production", label: "Video Production" },
];

function BrandingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlIndustries = searchParams.getAll("gm_industry[]");
  const urlServices = searchParams.getAll("gm_service[]");

  const [selectedIndustries, setSelectedIndustries] = useState<string[]>(urlIndustries);
  const [selectedServices, setSelectedServices] = useState<string[]>(urlServices);
  const [panelOpen, setPanelOpen] = useState(
    urlIndustries.length > 0 || urlServices.length > 0
  );

  useEffect(() => {
    const ind = searchParams.getAll("gm_industry[]");
    const srv = searchParams.getAll("gm_service[]");
    setSelectedIndustries(ind);
    setSelectedServices(srv);
    if (ind.length > 0 || srv.length > 0) setPanelOpen(true);
  }, [searchParams]);

  const updateUrl = (ind: string[], srv: string[]) => {
    const params = new URLSearchParams();
    ind.forEach((v) => params.append("gm_industry[]", v));
    srv.forEach((v) => params.append("gm_service[]", v));
    const qs = params.toString();
    router.replace(qs ? `/branding?${qs}` : "/branding", { scroll: false });
  };

  const toggleIndustry = (val: string) => {
    const next = selectedIndustries.includes(val)
      ? selectedIndustries.filter((x) => x !== val)
      : [...selectedIndustries, val];
    setSelectedIndustries(next);
    updateUrl(next, selectedServices);
  };

  const toggleService = (val: string) => {
    const next = selectedServices.includes(val)
      ? selectedServices.filter((x) => x !== val)
      : [...selectedServices, val];
    setSelectedServices(next);
    updateUrl(selectedIndustries, next);
  };

  const filtered = useMemo(() => {
    return brandingProjects.filter((p) => {
      const okInd =
        selectedIndustries.length === 0 ||
        selectedIndustries.some((ind) => p.categories.includes(ind));
      const okSrv =
        selectedServices.length === 0 ||
        selectedServices.some((srv) => p.categories.includes(srv));
      return okInd && okSrv;
    });
  }, [selectedIndustries, selectedServices]);

  return (
    <div className="gm-branding-page">
      <div className="gm-branding-header">
        <div>
          <span className="gmh-eyebrow">
            <i className="gmh-eyebrow__dot" aria-hidden="true" />
            Portfolio Archive
          </span>
          <h1 className="gm-branding-header__title">
            Branding &amp; <span className="gmh-gradient-text">Design</span>
          </h1>
        </div>
        <span className="gm-branding-header__meta">
          {filtered.length} {filtered.length === 1 ? "Project" : "Projects"}
        </span>
      </div>

      <div className="gm-portfolio-filter">
        <div className="gm-filter-button-wrap">
          <span className="gm-branding-header__meta">
            {selectedIndustries.length + selectedServices.length > 0
              ? `${selectedIndustries.length + selectedServices.length} filters active`
              : "All disciplines"}
          </span>

          <button
            type="button"
            className={`gm-filter-toggle${panelOpen ? " active" : ""}`}
            aria-expanded={panelOpen}
            aria-controls="gmFilterPanel"
            onClick={() => setPanelOpen((v) => !v)}
          >
            <span className="gm-filter-bg" />
            <span className="gm-filter-content">
              <span className="gm-filter-icon">
                <span />
                <span />
                <span />
              </span>
              <span className="gm-filter-text">{panelOpen ? "CLOSE" : "FILTER"}</span>
            </span>
          </button>
        </div>

        <div className={`gm-filter-panel${panelOpen ? " active" : ""}`} id="gmFilterPanel">
          <div className="gm-filter-group">
            <div className="gm-filter-heading">Industry</div>
            <div className="gm-filter-options">
              {INDUSTRIES.map((item) => (
                <label key={item.value} className="gm-filter-option">
                  <input
                    type="checkbox"
                    checked={selectedIndustries.includes(item.value)}
                    onChange={() => toggleIndustry(item.value)}
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="gm-filter-group">
            <div className="gm-filter-heading">Services</div>
            <div className="gm-filter-options">
              {SERVICES.map((item) => (
                <label key={item.value} className="gm-filter-option">
                  <input
                    type="checkbox"
                    checked={selectedServices.includes(item.value)}
                    onChange={() => toggleService(item.value)}
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="gm-branding-grid" role="list">
        {filtered.length === 0 ? (
          <p className="gm-branding-empty">No projects match the selected filters.</p>
        ) : (
          filtered.map((project, idx) => (
            <article key={project.slug} className="gm-branding-card" role="listitem">
              <Link href={`/${project.slug}`} className="gm-branding-card__thumb">
                <img
                  src={project.img}
                  alt={project.title}
                  loading={idx < 4 ? "eager" : "lazy"}
                  decoding="async"
                  fetchPriority={idx < 2 ? "high" : "auto"}
                />
              </Link>
              <Link href={`/${project.slug}`} className="gm-branding-card__foot">
                <h2 className="gm-branding-card__title">{project.title}</h2>
                <i className="gm-branding-card__arrow" aria-hidden="true">
                  →
                </i>
              </Link>
            </article>
          ))
        )}
      </div>
    </div>
  );
}

export default function BrandingPage() {
  return (
    <Suspense fallback={<div className="gm-branding-page" />}>
      <BrandingContent />
    </Suspense>
  );
}
