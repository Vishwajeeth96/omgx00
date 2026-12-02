import { COUNTRIES } from "@/lib/content";

export type Location = {
  key: string;
  name: string;
  lat: number;
  lon: number;
  detail?: string;
  relation?: string;
  role?: string;
};

const KEYS = ["india", "vietnam", "china", "singapore", "indonesia", "kenya"];

export const locations: Location[] = COUNTRIES.map((c, i) => ({
  key: KEYS[i] ?? `loc-${i}`,
  name: c.name,
  lat: c.lat,
  lon: c.lon,
  role: c.role,
  detail: c.role,
  relation: c.relation,
}));
