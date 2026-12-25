import { S as useLoaderData } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/page-data-BVfwJpHo.js
/**
* A page's loader data, without naming the route it came from.
*
* Every public page exists twice — once at /x and once at /bn/x — rendering
* the same component. Binding to a route id would tie the component to one of
* them, so it reads from whichever match is in front of it.
*/
function usePageData() {
	return useLoaderData({ strict: false });
}
//#endregion
export { usePageData as t };
