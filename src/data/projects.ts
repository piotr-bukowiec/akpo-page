import type { KeysOf } from "@/lib/i18n-types";
import type { StaticImageData } from "next/image";
import p10a from "@/assets/images/projects/10a.webp";
import p10b from "@/assets/images/projects/10b.webp";
import p10c from "@/assets/images/projects/10c.webp";
import p11a from "@/assets/images/projects/11a.webp";
import p11b from "@/assets/images/projects/11b.webp";
import p11c from "@/assets/images/projects/11c.webp";
import p12a from "@/assets/images/projects/12a.webp";
import p12b from "@/assets/images/projects/12b.webp";
import p12c from "@/assets/images/projects/12c.webp";
import p13a from "@/assets/images/projects/13a.webp";
import p13b from "@/assets/images/projects/13b.webp";
import p13c from "@/assets/images/projects/13c.webp";
import p14a from "@/assets/images/projects/14a.webp";
import p14b from "@/assets/images/projects/14b.webp";
import p14c from "@/assets/images/projects/14c.webp";

/**
 * Portfolio. Texts live in messages/{locale}.json under projects.<id>.*
 * To rename a project, edit only projects.<id>.title in each locale file.
 * To add a description, add projects.<id>.description and set descriptionKey.
 */
export type Project = {
  id: string;
  images: { src: StaticImageData; altKey: KeysOf<"projects"> }[];
  titleKey: KeysOf<"projects">;
  descriptionKey?: KeysOf<"projects">;
};

export const projects: Project[] = [
  {
    id: "project1",
    titleKey: "project1.title",
    images: [
      { src: p10c, altKey: "project1.alt3" },
      { src: p10a, altKey: "project1.alt1" },
      { src: p10b, altKey: "project1.alt2" },
    ],
  },
  {
    id: "project2",
    titleKey: "project2.title",
    images: [
      { src: p11a, altKey: "project2.alt1" },
      { src: p11b, altKey: "project2.alt2" },
      { src: p11c, altKey: "project2.alt3" },
    ],
  },
  {
    id: "project3",
    titleKey: "project3.title",
    images: [
      { src: p12b, altKey: "project3.alt2" },
      { src: p12a, altKey: "project3.alt1" },
      { src: p12c, altKey: "project3.alt3" },
    ],
  },
  {
    id: "project4",
    titleKey: "project4.title",
    images: [
      { src: p13a, altKey: "project4.alt1" },
      { src: p13b, altKey: "project4.alt2" },
      { src: p13c, altKey: "project4.alt3" },
    ],
  },
  {
    id: "project5",
    titleKey: "project5.title",
    images: [
      { src: p14a, altKey: "project5.alt1" },
      { src: p14b, altKey: "project5.alt2" },
      { src: p14c, altKey: "project5.alt3" },
    ],
  },
];
