import type { KeysOf } from "@/lib/i18n-types";
import type { ImagePath } from "./images.generated";

/**
 * Portfolio. Texts live in messages/{locale}.json under projects.<id>.*
 * To rename a project, edit only projects.<id>.title in each locale file.
 * To add a description, add projects.<id>.description and set descriptionKey.
 */
export type Project = {
  id: string;
  images: { src: ImagePath; altKey: KeysOf<"projects"> }[];
  titleKey: KeysOf<"projects">;
  descriptionKey?: KeysOf<"projects">;
};

export const projects: Project[] = [
  {
    id: "project1",
    titleKey: "project1.title",
    images: [
      { src: "/images/projects/10c.webp", altKey: "project1.alt3" },
      { src: "/images/projects/10a.webp", altKey: "project1.alt1" },
      { src: "/images/projects/10b.webp", altKey: "project1.alt2" },
    ],
  },
  {
    id: "project2",
    titleKey: "project2.title",
    images: [
      { src: "/images/projects/11a.webp", altKey: "project2.alt1" },
      { src: "/images/projects/11b.webp", altKey: "project2.alt2" },
      { src: "/images/projects/11c.webp", altKey: "project2.alt3" },
    ],
  },
  {
    id: "project3",
    titleKey: "project3.title",
    images: [
      { src: "/images/projects/12b.webp", altKey: "project3.alt2" },
      { src: "/images/projects/12a.webp", altKey: "project3.alt1" },
      { src: "/images/projects/12c.webp", altKey: "project3.alt3" },
    ],
  },
  {
    id: "project4",
    titleKey: "project4.title",
    images: [
      { src: "/images/projects/13a.webp", altKey: "project4.alt1" },
      { src: "/images/projects/13b.webp", altKey: "project4.alt2" },
      { src: "/images/projects/13c.webp", altKey: "project4.alt3" },
    ],
  },
  {
    id: "project5",
    titleKey: "project5.title",
    images: [
      { src: "/images/projects/14a.webp", altKey: "project5.alt1" },
      { src: "/images/projects/14b.webp", altKey: "project5.alt2" },
      { src: "/images/projects/14c.webp", altKey: "project5.alt3" },
    ],
  },
];
