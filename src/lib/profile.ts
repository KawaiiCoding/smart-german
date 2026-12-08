// The learner's own details, used to make practice sentences true for them.
// They live only in this browser's storage. Nothing personal is written into the app's code,
// so publishing the app reveals nothing about who uses it.
export interface Profile {
  name: string;
  city: string;
  country: string; // in German, in the form used after "aus": "Kanada", "der Türkei", "den USA"
  countryEn: string;
  job: string; // in German, e.g. "Ingenieur" / "Ingenieurin"
  jobEn: string; // with article, e.g. "an engineer"
  years: number; // years lived in Germany
  year: string; // year of arrival
}

/** A neutral sample person. Shown until the learner enters their own details. */
export const DEFAULT_PROFILE: Profile = {
  name: "Sam", city: "Berlin", country: "Kanada", countryEn: "Canada",
  job: "Ingenieur", jobEn: "an engineer", years: 5, year: "2019",
};

/** Replace {name}, {city}, {country}, {countryEn}, {job}, {jobEn}, {yearsDe}, {yearsEn}, {year}. */
export function fill(text: string, p: Profile): string {
  if (!text.includes("{")) return text;
  const n = Math.max(1, Math.round(p.years) || 1);
  const map: Record<string, string> = {
    name: p.name, city: p.city, country: p.country, countryEn: p.countryEn, job: p.job, jobEn: p.jobEn, year: p.year,
    yearsDe: n === 1 ? "einem Jahr" : `${n} Jahren`,
    yearsEn: n === 1 ? "one year" : `${n} years`,
  };
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (map[k]?.trim() ? map[k].trim() : (DEFAULT_PROFILE as unknown as Record<string, string>)[k] ?? m));
}

export const isSample = (p: Profile): boolean => JSON.stringify(p) === JSON.stringify(DEFAULT_PROFILE);
