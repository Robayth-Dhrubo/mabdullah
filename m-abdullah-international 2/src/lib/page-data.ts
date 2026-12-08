import { useLoaderData } from "@tanstack/react-router";

/**
 * A page's loader data, without naming the route it came from.
 *
 * Every public page exists twice — once at /x and once at /bn/x — rendering
 * the same component. Binding to a route id would tie the component to one of
 * them, so it reads from whichever match is in front of it.
 */
export function usePageData<T>(): T {
  return useLoaderData({ strict: false } as never) as T;
}
