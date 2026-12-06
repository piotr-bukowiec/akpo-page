import { notFound } from "next/navigation";
import { connection } from "next/server";

/** Unknown paths have no useful static shell (and no loading screen): render the 404 on request. */
export const instant = false;

/** Any unknown path under a locale renders the localised not-found page. */
export default async function CatchAll() {
  // Unknown paths only exist at request time – mark this route as dynamic.
  await connection();
  notFound();
}
