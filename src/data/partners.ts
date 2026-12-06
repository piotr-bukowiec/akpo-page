import type { ImagePath } from "./images.generated";

/**
 * Partner brands. `logo` is optional – brands without a logo file are rendered
 * as a text wordmark until a logo is added (see README → Partners).
 */
export type Partner = {
  name: string;
  url: string;
  logo?: ImagePath;
};

export const partners: Partner[] = [
  { name: "Aluprof", url: "https://aluprof.eu", logo: "/images/partners/aluprof.webp" },
  { name: "Aliplast", url: "https://www.aliplast.com", logo: "/images/partners/aliplast.webp" },
  { name: "Reynaers Aluminium", url: "https://www.reynaers.com", logo: "/images/partners/reynaers.webp" },
  { name: "Wicona", url: "https://www.wicona.com", logo: "/images/partners/wicona.webp" },
  // Formerly Sapa – no Hydro logo in the scraped data yet.
  { name: "Hydro", url: "https://www.hydro.com" },
  { name: "Pressglass", url: "https://www.pressglass.com", logo: "/images/partners/pressglass.webp" },
  { name: "Polflam", url: "https://www.polflam.com", logo: "/images/partners/polflam.webp" },
  { name: "Winkhaus", url: "https://www.winkhaus.com", logo: "/images/partners/winkhaus.webp" },
  { name: "dormakaba", url: "https://www.dormakaba.com", logo: "/images/partners/dormakaba.webp" },
];
