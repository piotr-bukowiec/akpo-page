import type { StaticImageData } from "next/image";
import aluprof from "@/assets/images/partners/aluprof.webp";
import aliplast from "@/assets/images/partners/aliplast.webp";
import reynaers from "@/assets/images/partners/reynaers.webp";
import wicona from "@/assets/images/partners/wicona.webp";
import pressglass from "@/assets/images/partners/pressglass.webp";
import polflam from "@/assets/images/partners/polflam.webp";
import winkhaus from "@/assets/images/partners/winkhaus.webp";
import dormakaba from "@/assets/images/partners/dormakaba.webp";

/**
 * Partner brands. `logo` is optional – brands without a logo file are rendered
 * as a text wordmark until a logo is added (see README → Partners).
 */
export type Partner = {
  name: string;
  url: string;
  logo?: StaticImageData;
};

export const partners: Partner[] = [
  { name: "Aluprof", url: "https://aluprof.eu", logo: aluprof },
  { name: "Aliplast", url: "https://www.aliplast.com", logo: aliplast },
  { name: "Reynaers Aluminium", url: "https://www.reynaers.com", logo: reynaers },
  { name: "Wicona", url: "https://www.wicona.com", logo: wicona },
  // Formerly Sapa – no Hydro logo in the scraped data yet.
  { name: "Hydro", url: "https://www.hydro.com" },
  { name: "Pressglass", url: "https://www.pressglass.com", logo: pressglass },
  { name: "Polflam", url: "https://www.polflam.com", logo: polflam },
  { name: "Winkhaus", url: "https://www.winkhaus.com", logo: winkhaus },
  { name: "dormakaba", url: "https://www.dormakaba.com", logo: dormakaba },
];
