import type { SiteData } from "@/lib/site-types";

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

// Reads the start of a period like "Aug 2026 - Present" as a sortable number (year * 12 + month).
function periodStart(period: string) {
  const match = period.trim().match(/^([A-Za-z]{3})\w*\s+(\d{4})/);
  if (!match) return 0;
  const month = MONTHS.indexOf(match[1].toLowerCase());
  return Number(match[2]) * 12 + Math.max(month, 0);
}

type Experience = SiteData["experiences"][number];

// Current roles first, then the most recent start date; sortOrder breaks ties.
export function compareExperiences(a: Experience, b: Experience) {
  if (a.current !== b.current) return a.current ? -1 : 1;
  const byStart = periodStart(b.periodEn) - periodStart(a.periodEn);
  if (byStart !== 0) return byStart;
  return a.sortOrder - b.sortOrder;
}

export function orderSiteData(data: SiteData): SiteData {
  return {
    ...data,
    experiences: [...data.experiences].sort(compareExperiences),
    projects: [...data.projects].sort((a, b) => a.sortOrder - b.sortOrder),
  };
}
