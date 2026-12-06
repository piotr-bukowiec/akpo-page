import type { Messages } from "next-intl";
import type { ImagePath } from "./images.generated";

type Items = Messages["offer"]["items"];
type ServiceId = keyof Items;

export type Service<Id extends ServiceId = ServiceId> = {
  id: Id;
  image: ImagePath;
  /** Feature keys under offer.items.<id>.features, in display order. */
  features: (keyof Items[Id]["features"])[];
  /** Optional link to a catalogue in the downloads section. */
  catalog?: boolean;
};

function service<Id extends ServiceId>(s: Service<Id>): Service {
  return s as unknown as Service;
}

export const services: Service[] = [
  service({
    id: "aluminium",
    image: "/images/services/aluminium.webp",
    features: ["windowsDoors", "sliding", "fireRated", "facades", "winterGardens", "additional"],
  }),
  service({
    id: "facades",
    image: "/images/services/facades.webp",
    features: ["composite", "hpl", "fibreCement", "rockpanel", "fabrication"],
  }),
  service({
    id: "glass",
    image: "/images/services/glass.webp",
    features: ["structures", "balustrades", "canopies"],
  }),
  service({
    id: "shading",
    image: "/images/services/shading.webp",
    features: ["rollerShutters", "blinds", "screens", "insectScreen"],
    catalog: true,
  }),
  service({
    id: "gates",
    image: "/images/services/gates.webp",
    features: ["sectional", "upAndOver", "sideHinged", "industrial", "roller"],
  }),
  service({
    id: "insectScreens",
    image: "/images/services/insect-screens.webp",
    features: ["windows", "integrated"],
  }),
  service({
    id: "doors",
    image: "/images/services/doors.webp",
    features: ["classic", "standard", "panels"],
    catalog: true,
  }),
];
