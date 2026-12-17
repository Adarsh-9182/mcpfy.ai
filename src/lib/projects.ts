import { platformPages } from "./platform";
import { productPages } from "./products";

/** All twelve systems, in the order they appear in menus and the work grid. */
export const projects = [...platformPages, ...Object.values(productPages)];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
