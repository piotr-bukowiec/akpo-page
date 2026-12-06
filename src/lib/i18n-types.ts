import type { MessageKeys, Messages, NestedKeyOf } from "next-intl";

/** Leaf message keys inside a namespace, e.g. KeysOf<"projects"> → "project1.title" | … */
export type KeysOf<NS extends keyof Messages> = MessageKeys<Messages[NS], NestedKeyOf<Messages[NS]>>;
