import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createSsrRpc } from "./createSsrRpc-FthdrIgz.mjs";
import { a as enumType, c as objectType, l as stringType, n as booleanType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-Kg4HPn2H.js
/**
* Server functions behind the dashboard.
*
* Every one of them calls requireStaff first. The dashboard hides links a role
* may not use, but that is cosmetic — this file is where access is decided,
* because a hidden link is still a reachable endpoint.
*/
/** For a page load: an unauthenticated visitor is sent to the sign-in page. */
/** For a button press: a refusal is a message, not a redirect mid-edit. */
var getSession = createServerFn({ method: "GET" }).handler(createSsrRpc("4762a7b9fed85d05d15d2ac788567f61b35a3835602173c2d5f6b3bb11dec5db"));
var adminSignIn = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("c8d149f65390ff3ab6c68f8e6ac1ad034fad5d32838e8cb452b531ce3f740e13"));
var adminSignOut = createServerFn({ method: "POST" }).handler(createSsrRpc("2b10f0140a3214a39f9c262547ddc401a9b4466937c39fabfba805a5cc46fa57"));
var getStats = createServerFn({ method: "GET" }).handler(createSsrRpc("091788bf0f8d3e2374556732315414d3d657a44a3c79f35fc37cb351ddfd34a5"));
var adminGetJobs = createServerFn({ method: "GET" }).handler(createSsrRpc("251888ae0c1a5de4d8e09396c271d86fdf6dc810d382b40ebe75ee67e72fb770"));
var adminSaveJob = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("904a74f3772724737bb1af344eb3e8d416597df4e89ad80718c29e6bc0ba8130"));
var adminDeleteJob = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("e36992637e9818faa4d930481961b0f82cc1b0d606c0896fa39658332111c197"));
var adminGetNotices = createServerFn({ method: "GET" }).handler(createSsrRpc("8ce09a8a886656cad26766ece10181e43574b432311a073f21ed6383b5f413ad"));
var adminSaveNotice = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("373e79c487de12cab1db548663ce2d6ead04728cc9d3c49d437ff0e9e124fd47"));
var adminDeleteNotice = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("560afa38a36096401704d6fbedfdb0a4bce21045aa7ec549ff8583469867754d"));
var adminGetApplications = createServerFn({ method: "GET" }).validator((input) => input ?? {}).handler(createSsrRpc("0fa69750e419dd0028a2ba0dc643949caba5c8b25c673d027495ac033cedd4ce"));
createServerFn({ method: "GET" }).validator((input) => input).handler(createSsrRpc("398928d42aa49a2fb2cbce2051ce3a301d60b884e4a9076045836a7f45f03f5d"));
var adminSetStage = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("9c58c66f04621fa08d3a8f9c597151158839c6ad85eb269e261e472e918888f9"));
var adminDeleteApplication = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("b03d2ae86fec0d0b2ce9e9993bb72cc2d1fc36f5fab1f2ed812bd1ae27117e5a"));
/**
* A signed, short-lived link to one CV. Restricted to the two roles that may
* see candidate documents at all, and never a public URL.
*/
var adminCvLink = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("3bdebd7e7e34249a38a7afcc73ebcde941018ed7545c1dbad10e53e5edcd3ef2"));
var adminGetEnquiries = createServerFn({ method: "GET" }).validator((input) => input ?? {}).handler(createSsrRpc("8492d77cbae64402a12f332fea328ed4e6d8f325f5490a5d27381f042a6fc7f2"));
var adminSetEnquiryHandled = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("6560361a951af2de55024c4eee0ba13851ecee6a53edddb406cbaf6e0eaa28b3"));
var adminDeleteEnquiry = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("80409164f3813270dfaec548d5c6fdd70a8c6b55d85ff52f4fb59ae56eedb51b"));
var adminGetCourses = createServerFn({ method: "GET" }).handler(createSsrRpc("cf675f071443c5314f153150974d920be3113cb94e4f22da997476b8631c1ef3"));
var adminSaveCourse = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("cd6cf5656b4923357820f5760237fc0d1e124362f9e11f60bbf21d14f6dba08e"));
var adminDeleteCourse = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("c70b7aef573df5ae850bebc7b2db453c996ffdc1ee1b9daa0df88fea2f728c2b"));
var adminGetStories = createServerFn({ method: "GET" }).handler(createSsrRpc("dec3a489e6495bf8383739e7af50d6aea61c850e949f560ead51486beef78201"));
var adminSaveStory = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("0d9b8cb687dc9b3506e16f53bb96b68399ee664b7eebc4e8fa50438c5f417c92"));
var adminDeleteStory = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("924cdfb614e6e4c4a3eae5c5d9804c774ae93ac4e25112ad1f3d7f51b86a9b15"));
var adminGetPages = createServerFn({ method: "GET" }).handler(createSsrRpc("8c6e8e6806223e802b3ce057ac8339ce7dddb124324efdd2bede3c6ad6c33116"));
var adminPublishPage = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("18203a3908b2276b87f714e1427ebb6edd458ce7f66d6b6497e30136d23d4f55"));
var adminGetSettings = createServerFn({ method: "GET" }).handler(createSsrRpc("524c3a227719e2ab233979efc70bf481e6e4890a0f7d43b794de01a5860c7cbb"));
var adminSaveSettings = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("e3fbe87b4d8f0bced34e6d6deb720387fbab726cefb505b31a43abf6374ae812"));
var adminGetDestinations = createServerFn({ method: "GET" }).handler(createSsrRpc("371d5682f376fbf7691a411ab9258e032669944cc75bc287fcefd43d0bff24a2"));
var adminSaveDestination = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("6aa58119ce2adfc06057b71f219378d83fbfc3442ec0b9f2d0dbfc5dbf6c5236"));
var adminDeleteDestination = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("2185b8effe2758622c2830117004bb539d851a993fee490a611191d5dc5e1b86"));
var adminGetTradeGroups = createServerFn({ method: "GET" }).handler(createSsrRpc("461cb768614316f00af4a2d2747915566549cc01945798d9e3e27dabfaa39b2b"));
var adminSaveTradeGroup = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("89be0532fb7bdba5e11d839ab375dff2fd0e4c35ae04135a203f21512bb28ad1"));
var adminGetMedia = createServerFn({ method: "GET" }).handler(createSsrRpc("4cc38e2a90a565e1cd43830791c465d0b58175f9cfc72ada4b9ef573de70f65a"));
var adminSaveMedia = createServerFn({ method: "POST" }).validator((form) => form).handler(createSsrRpc("f82a98a323fbd07cba40fe4a7a702288c77a6ef7bd5bf5c2e9c6a80ebd42e46a"));
var adminDeleteMedia = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("6433e41db348a71c2e610263a255ae13eaf8de0f92aece0a36e1316f298373b6"));
var adminAuditLog = createServerFn({ method: "GET" }).handler(createSsrRpc("d2717804ed6c99ace09eff09284f7c57d779e1e43b20b3f76a2263a43e91de52"));
var adminGetStaff = createServerFn({ method: "GET" }).handler(createSsrRpc("66d96f3e6bc84df7570f3465cd20ae127bb4d6fdeb21addb4827972e9966a41b"));
var adminSetStaffRole = createServerFn({ method: "POST" }).validator((input) => objectType({
	id: stringType().min(1).max(64),
	role: enumType([
		"super_admin",
		"recruitment_officer",
		"content_editor",
		"translation_reviewer"
	]),
	active: booleanType()
}).parse(input)).handler(createSsrRpc("190297f00c9b06ebcad9178b0ea6a6e007f6baa302fdb6a93e4e1fa3d9bb1ff1"));
var acceptStaffInvitation = createServerFn({ method: "POST" }).validator((value) => value).handler(createSsrRpc("83b8209d216239047c73544a3f99d706414514e74e873b771733bc59ae1cdd55"));
//#endregion
export { adminSaveSettings as A, adminGetTradeGroups as C, adminSaveJob as D, adminSaveDestination as E, adminSetStage as F, adminSignIn as I, adminSignOut as L, adminSaveTradeGroup as M, adminSetEnquiryHandled as N, adminSaveMedia as O, adminSetStaffRole as P, getSession as R, adminGetStories as S, adminSaveCourse as T, adminGetMedia as _, adminDeleteCourse as a, adminGetSettings as b, adminDeleteJob as c, adminDeleteStory as d, adminGetApplications as f, adminGetJobs as g, adminGetEnquiries as h, adminDeleteApplication as i, adminSaveStory as j, adminSaveNotice as k, adminDeleteMedia as l, adminGetDestinations as m, adminAuditLog as n, adminDeleteDestination as o, adminGetCourses as p, adminCvLink as r, adminDeleteEnquiry as s, acceptStaffInvitation as t, adminDeleteNotice as u, adminGetNotices as v, adminPublishPage as w, adminGetStaff as x, adminGetPages as y, getStats as z };
