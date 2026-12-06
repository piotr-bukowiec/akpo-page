import type { Messages } from "next-intl";
import type { StaticImageData } from "next/image";
import aluminium from "@/assets/images/services/aluminium.webp";
import facades from "@/assets/images/services/facades.webp";
import glass from "@/assets/images/services/glass.webp";
import shading from "@/assets/images/services/shading.webp";
import gates from "@/assets/images/services/gates.webp";
import insectScreens from "@/assets/images/services/insect-screens.webp";
import doors from "@/assets/images/services/doors.webp";

type Items = Messages["offer"]["items"];
type ServiceId = keyof Items;

export type Service<Id extends ServiceId = ServiceId> = {
  id: Id;
  image: StaticImageData;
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
    image: aluminium,
    features: ["windowsDoors", "sliding", "fireRated", "facades", "winterGardens", "additional"],
  }),
  service({
    id: "facades",
    image: facades,
    features: ["composite", "hpl", "fibreCement", "rockpanel", "fabrication"],
  }),
  service({
    id: "glass",
    image: glass,
    features: ["structures", "balustrades", "canopies"],
  }),
  service({
    id: "shading",
    image: shading,
    features: ["rollerShutters", "blinds", "screens", "insectScreen"],
    catalog: true,
  }),
  service({
    id: "gates",
    image: gates,
    features: ["sectional", "upAndOver", "sideHinged", "industrial", "roller"],
  }),
  service({
    id: "insectScreens",
    image: insectScreens,
    features: ["windows", "integrated"],
  }),
  service({
    id: "doors",
    image: doors,
    features: ["classic", "standard", "panels"],
    catalog: true,
  }),
];
