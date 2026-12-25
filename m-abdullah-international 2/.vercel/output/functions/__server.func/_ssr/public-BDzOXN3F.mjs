import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createSsrRpc } from "./createSsrRpc-FthdrIgz.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/public-BDzOXN3F.js
/**
* Server functions the public pages call.
*
* Everything here is reachable by anyone, so every one of them validates its
* input with the shared schema, and the three that write are rate-limited.
*/
/** Pulls plain fields out of a FormData submission. */
var getHomeUpdates = createServerFn({ method: "GET" }).handler(createSsrRpc("91d8b6662d843724bf5b9dad1a215c8b4a7665c81f0a3a0f7348bfba94dba503"));
var getJobs = createServerFn({ method: "GET" }).validator((input) => input ?? {}).handler(createSsrRpc("8200c05e229d24de5bfa23cd753d66b151660b0a05d2aaf33d326bb923ebf23d"));
var getJobBySlug = createServerFn({ method: "GET" }).validator((input) => input).handler(createSsrRpc("64e5d330c35ffc83c5741392ca1dff9174a86fa35761f7407f234e087d7a486b"));
var getNotices = createServerFn({ method: "GET" }).handler(createSsrRpc("84e965271dabb61756bd05f575351e1ad212790060464a81125b1dc9e164781b"));
var getCourses = createServerFn({ method: "GET" }).handler(createSsrRpc("2440916c7b9667d60d481d90ecca75f101b123df114d051001ffe39f2eb43026"));
var getStories = createServerFn({ method: "GET" }).handler(createSsrRpc("18939f5ddd61b4909f0204609b5112d96d2176fac070c2103fc0f5fc00f8bb19"));
var getGallery = createServerFn({ method: "GET" }).handler(createSsrRpc("f5a93a8b500aa61782782d253c049fd6af77cb60a77277d5b1ef30120cc1dd5e"));
var getDestinations = createServerFn({ method: "GET" }).handler(createSsrRpc("8b0e3bcba4074e57fcfb9b52d75c98259542baeef50d6c62c29185277cc7fea1"));
var getSiteSettings = createServerFn({ method: "GET" }).handler(createSsrRpc("c819f55012faf4e2cc434e453344c512c26537b22de425225e2b1085fe3f76d1"));
var submitApplication = createServerFn({ method: "POST" }).validator((form) => form).handler(createSsrRpc("f50eceeee3f1d1f196f4c6bf9e48d98caba525abe237f5d9210b7576123d4c23"));
var submitEnquiry = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("32b9ae1f4a4725e0fcb6192abe9fcfa3ea3822e8d0d631716eeecd219c870e5d"));
var submitManpowerRequest = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("20d35c846d125ef03081c2586e22f6619222730582056cf8ab6b96a2636fe709"));
var lookupStatus = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("4f448ba3a0da3f89870ffca3728b9c4bc2077fe021fbc471b8f5d0a67086a4e3"));
//#endregion
export { getJobBySlug as a, getSiteSettings as c, submitApplication as d, submitEnquiry as f, getHomeUpdates as i, getStories as l, getDestinations as n, getJobs as o, submitManpowerRequest as p, getGallery as r, getNotices as s, getCourses as t, lookupStatus as u };
