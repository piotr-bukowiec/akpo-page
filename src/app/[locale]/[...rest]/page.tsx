import { notFound } from "next/navigation";
import { connection } from "next/server";

/** Any unknown path under a locale renders the localised not-found page. */
export default async function CatchAll() {
  // Unknown paths only exist at request time – mark this route as dynamic.
  await connection();
  notFound();
}
