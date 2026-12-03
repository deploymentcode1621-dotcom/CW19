import { notFound } from "next/navigation";

/** Any unknown address under /en or /mr shows the translated 404 page. */
export default function CatchAll() {
  notFound();
}
