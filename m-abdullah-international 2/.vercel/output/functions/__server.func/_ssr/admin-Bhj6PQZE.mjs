import { Y as redirect } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { a as enumType, c as objectType, l as stringType, n as booleanType } from "../_libs/zod.mjs";
import { r as rolePermissions } from "./domain-94hlOmFx.mjs";
import { a as databaseStatus, c as serviceClient } from "./supabase-DpMUKd9S.mjs";
import { t as repository } from "./ssr.mjs";
import { i as dictionaryFor, n as correct, o as pageChange, r as createServerRpc, s as pageFields } from "./translate-Nul50GFX.mjs";
import { _ as tradeGroupInputSchema, a as destinationInputSchema, c as loginSchema, d as noticeInputSchema, f as rateLimit, g as storyInputSchema, i as courseInputSchema, m as stageUpdateSchema, n as TooManyRequests, p as settingsSchema, s as jobInputSchema, u as mediaInputSchema, v as validUpload } from "./schemas-CFX8wqBX.mjs";
import { a as requireStaff, i as devLoginAvailable, n as actorFor, o as signIn, r as currentStaff, s as signOut, t as NotAuthorised } from "./auth-BpGJVMwc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-Bhj6PQZE.js
/**
* Server functions behind the dashboard.
*
* Every one of them calls requireStaff first. The dashboard hides links a role
* may not use, but that is cosmetic — this file is where access is decided,
* because a hidden link is still a reachable endpoint.
*/
/** For a page load: an unauthenticated visitor is sent to the sign-in page. */
async function guard(permission) {
	try {
		return await requireStaff(permission);
	} catch (error) {
		if (error instanceof NotAuthorised) throw redirect({ to: "/admin/login" });
		throw error;
	}
}
/** For a button press: a refusal is a message, not a redirect mid-edit. */
async function attempt(permission, run) {
	try {
		await run(await requireStaff(permission));
		return { ok: true };
	} catch (error) {
		if (error instanceof NotAuthorised) return {
			ok: false,
			message: error.message
		};
		if (error && typeof error === "object" && "issues" in error) {
			const issues = error.issues;
			const out = {};
			for (const issue of issues) {
				const key = issue.path.join(".");
				if (key && !out[key]) out[key] = issue.message;
			}
			return {
				ok: false,
				message: "Please check the highlighted fields.",
				fieldErrors: out
			};
		}
		return {
			ok: false,
			message: error instanceof Error ? error.message : "That change could not be saved."
		};
	}
}
var getSession_createServerFn_handler = createServerRpc({
	id: "4762a7b9fed85d05d15d2ac788567f61b35a3835602173c2d5f6b3bb11dec5db",
	name: "getSession",
	filename: "src/api/admin.ts"
}, (opts) => getSession.__executeServer(opts));
var getSession = createServerFn({ method: "GET" }).handler(getSession_createServerFn_handler, async () => ({
	staff: await currentStaff(),
	persistent: repository().persistent,
	databaseStatus,
	devLogin: devLoginAvailable()
}));
var adminSignIn_createServerFn_handler = createServerRpc({
	id: "c8d149f65390ff3ab6c68f8e6ac1ad034fad5d32838e8cb452b531ce3f740e13",
	name: "adminSignIn",
	filename: "src/api/admin.ts"
}, (opts) => adminSignIn.__executeServer(opts));
var adminSignIn = createServerFn({ method: "POST" }).validator((input) => input).handler(adminSignIn_createServerFn_handler, async ({ data }) => {
	const parsed = loginSchema.safeParse(data);
	if (!parsed.success) return {
		ok: false,
		message: "Enter an email address and a password."
	};
	try {
		await rateLimit("staff-login", 10, 15);
	} catch (error) {
		return {
			ok: false,
			message: error instanceof TooManyRequests ? error.message : "Sign-in is temporarily unavailable."
		};
	}
	const result = await signIn(parsed.data.email, parsed.data.password);
	return result.ok ? { ok: true } : {
		ok: false,
		message: result.message
	};
});
var adminSignOut_createServerFn_handler = createServerRpc({
	id: "2b10f0140a3214a39f9c262547ddc401a9b4466937c39fabfba805a5cc46fa57",
	name: "adminSignOut",
	filename: "src/api/admin.ts"
}, (opts) => adminSignOut.__executeServer(opts));
var adminSignOut = createServerFn({ method: "POST" }).handler(adminSignOut_createServerFn_handler, async () => {
	signOut();
	return { ok: true };
});
var getStats_createServerFn_handler = createServerRpc({
	id: "091788bf0f8d3e2374556732315414d3d657a44a3c79f35fc37cb351ddfd34a5",
	name: "getStats",
	filename: "src/api/admin.ts"
}, (opts) => getStats.__executeServer(opts));
var getStats = createServerFn({ method: "GET" }).handler(getStats_createServerFn_handler, async () => {
	const staff = await guard();
	const allowed = rolePermissions[staff.role];
	const stats = await repository().stats();
	return {
		newApplications: allowed.candidates ? stats.newApplications : 0,
		unhandledEnquiries: allowed.candidates ? stats.unhandledEnquiries : 0,
		openJobs: allowed.jobs ? stats.openJobs : 0,
		closingSoon: allowed.jobs ? stats.closingSoon : 0,
		liveNotices: allowed.notices ? stats.liveNotices : 0,
		unpublishedStories: allowed.content ? stats.unpublishedStories : 0
	};
});
var adminGetJobs_createServerFn_handler = createServerRpc({
	id: "251888ae0c1a5de4d8e09396c271d86fdf6dc810d382b40ebe75ee67e72fb770",
	name: "adminGetJobs",
	filename: "src/api/admin.ts"
}, (opts) => adminGetJobs.__executeServer(opts));
var adminGetJobs = createServerFn({ method: "GET" }).handler(adminGetJobs_createServerFn_handler, async () => {
	await guard("jobs");
	return repository().adminListJobs();
});
var adminSaveJob_createServerFn_handler = createServerRpc({
	id: "904a74f3772724737bb1af344eb3e8d416597df4e89ad80718c29e6bc0ba8130",
	name: "adminSaveJob",
	filename: "src/api/admin.ts"
}, (opts) => adminSaveJob.__executeServer(opts));
var adminSaveJob = createServerFn({ method: "POST" }).validator((input) => input).handler(adminSaveJob_createServerFn_handler, async ({ data }) => attempt("jobs", async (staff) => {
	const values = jobInputSchema.parse(data.values);
	await repository().saveJob(actorFor(staff), values, data.id);
}));
var adminDeleteJob_createServerFn_handler = createServerRpc({
	id: "e36992637e9818faa4d930481961b0f82cc1b0d606c0896fa39658332111c197",
	name: "adminDeleteJob",
	filename: "src/api/admin.ts"
}, (opts) => adminDeleteJob.__executeServer(opts));
var adminDeleteJob = createServerFn({ method: "POST" }).validator((input) => input).handler(adminDeleteJob_createServerFn_handler, async ({ data }) => attempt("jobs", async (staff) => {
	await repository().deleteJob(actorFor(staff), data.id);
}));
var adminGetNotices_createServerFn_handler = createServerRpc({
	id: "8ce09a8a886656cad26766ece10181e43574b432311a073f21ed6383b5f413ad",
	name: "adminGetNotices",
	filename: "src/api/admin.ts"
}, (opts) => adminGetNotices.__executeServer(opts));
var adminGetNotices = createServerFn({ method: "GET" }).handler(adminGetNotices_createServerFn_handler, async () => {
	await guard("notices");
	return repository().adminListNotices();
});
var adminSaveNotice_createServerFn_handler = createServerRpc({
	id: "373e79c487de12cab1db548663ce2d6ead04728cc9d3c49d437ff0e9e124fd47",
	name: "adminSaveNotice",
	filename: "src/api/admin.ts"
}, (opts) => adminSaveNotice.__executeServer(opts));
var adminSaveNotice = createServerFn({ method: "POST" }).validator((input) => input).handler(adminSaveNotice_createServerFn_handler, async ({ data }) => attempt("notices", async (staff) => {
	const values = noticeInputSchema.parse(data.values);
	await repository().saveNotice(actorFor(staff), values, data.id);
}));
var adminDeleteNotice_createServerFn_handler = createServerRpc({
	id: "560afa38a36096401704d6fbedfdb0a4bce21045aa7ec549ff8583469867754d",
	name: "adminDeleteNotice",
	filename: "src/api/admin.ts"
}, (opts) => adminDeleteNotice.__executeServer(opts));
var adminDeleteNotice = createServerFn({ method: "POST" }).validator((input) => input).handler(adminDeleteNotice_createServerFn_handler, async ({ data }) => attempt("notices", async (staff) => {
	await repository().deleteNotice(actorFor(staff), data.id);
}));
var adminGetApplications_createServerFn_handler = createServerRpc({
	id: "0fa69750e419dd0028a2ba0dc643949caba5c8b25c673d027495ac033cedd4ce",
	name: "adminGetApplications",
	filename: "src/api/admin.ts"
}, (opts) => adminGetApplications.__executeServer(opts));
var adminGetApplications = createServerFn({ method: "GET" }).validator((input) => input ?? {}).handler(adminGetApplications_createServerFn_handler, async ({ data }) => {
	await guard("candidates");
	return repository().listApplications(data.stage);
});
var adminGetApplication_createServerFn_handler = createServerRpc({
	id: "398928d42aa49a2fb2cbce2051ce3a301d60b884e4a9076045836a7f45f03f5d",
	name: "adminGetApplication",
	filename: "src/api/admin.ts"
}, (opts) => adminGetApplication.__executeServer(opts));
var adminGetApplication = createServerFn({ method: "GET" }).validator((input) => input).handler(adminGetApplication_createServerFn_handler, async ({ data }) => {
	await guard("candidates");
	return repository().getApplication(data.id);
});
var adminSetStage_createServerFn_handler = createServerRpc({
	id: "9c58c66f04621fa08d3a8f9c597151158839c6ad85eb269e261e472e918888f9",
	name: "adminSetStage",
	filename: "src/api/admin.ts"
}, (opts) => adminSetStage.__executeServer(opts));
var adminSetStage = createServerFn({ method: "POST" }).validator((input) => input).handler(adminSetStage_createServerFn_handler, async ({ data }) => attempt("candidates", async (staff) => {
	const values = stageUpdateSchema.parse(data);
	await repository().setApplicationStage(actorFor(staff), values.id, values.stage, values.internalNotes);
}));
var adminDeleteApplication_createServerFn_handler = createServerRpc({
	id: "b03d2ae86fec0d0b2ce9e9993bb72cc2d1fc36f5fab1f2ed812bd1ae27117e5a",
	name: "adminDeleteApplication",
	filename: "src/api/admin.ts"
}, (opts) => adminDeleteApplication.__executeServer(opts));
var adminDeleteApplication = createServerFn({ method: "POST" }).validator((input) => input).handler(adminDeleteApplication_createServerFn_handler, async ({ data }) => attempt("candidates", async (staff) => {
	await repository().deleteApplication(actorFor(staff), data.id);
}));
var adminCvLink_createServerFn_handler = createServerRpc({
	id: "3bdebd7e7e34249a38a7afcc73ebcde941018ed7545c1dbad10e53e5edcd3ef2",
	name: "adminCvLink",
	filename: "src/api/admin.ts"
}, (opts) => adminCvLink.__executeServer(opts));
var adminCvLink = createServerFn({ method: "POST" }).validator((input) => input).handler(adminCvLink_createServerFn_handler, async ({ data }) => {
	let actor;
	try {
		actor = await requireStaff("candidates");
	} catch {
		if (repository().persistent) await serviceClient().from("audit_log").insert({
			action: "cv.denied",
			entity: "applications",
			entity_id: String(data?.id ?? "").slice(0, 40)
		});
		return {
			url: null,
			message: "Your role cannot open candidate documents."
		};
	}
	if (repository().persistent) {
		const { error } = await serviceClient().from("audit_log").insert({
			actor: actor.id,
			action: "cv.request",
			entity: "applications",
			entity_id: data.id
		});
		if (error) return {
			url: null,
			message: "Could not record access. Retry later."
		};
	}
	const url = await repository().cvDownloadUrl(data.id);
	if (url) return { url };
	return {
		url: null,
		message: "No CV is stored for this application, or file storage is not configured yet."
	};
});
var adminGetEnquiries_createServerFn_handler = createServerRpc({
	id: "8492d77cbae64402a12f332fea328ed4e6d8f325f5490a5d27381f042a6fc7f2",
	name: "adminGetEnquiries",
	filename: "src/api/admin.ts"
}, (opts) => adminGetEnquiries.__executeServer(opts));
var adminGetEnquiries = createServerFn({ method: "GET" }).validator((input) => input ?? {}).handler(adminGetEnquiries_createServerFn_handler, async ({ data }) => {
	await guard("candidates");
	return repository().listEnquiries(data.handled);
});
var adminSetEnquiryHandled_createServerFn_handler = createServerRpc({
	id: "6560361a951af2de55024c4eee0ba13851ecee6a53edddb406cbaf6e0eaa28b3",
	name: "adminSetEnquiryHandled",
	filename: "src/api/admin.ts"
}, (opts) => adminSetEnquiryHandled.__executeServer(opts));
var adminSetEnquiryHandled = createServerFn({ method: "POST" }).validator((input) => input).handler(adminSetEnquiryHandled_createServerFn_handler, async ({ data }) => {
	try {
		const staff = await requireStaff("candidates");
		await repository().setEnquiryHandled(actorFor(staff), data.id, data.handled);
		return { ok: true };
	} catch (error) {
		return {
			ok: false,
			message: error instanceof Error ? error.message : "Could not update that."
		};
	}
});
var adminDeleteEnquiry_createServerFn_handler = createServerRpc({
	id: "80409164f3813270dfaec548d5c6fdd70a8c6b55d85ff52f4fb59ae56eedb51b",
	name: "adminDeleteEnquiry",
	filename: "src/api/admin.ts"
}, (opts) => adminDeleteEnquiry.__executeServer(opts));
var adminDeleteEnquiry = createServerFn({ method: "POST" }).validator((input) => input).handler(adminDeleteEnquiry_createServerFn_handler, async ({ data }) => attempt("candidates", async (staff) => {
	await repository().deleteEnquiry(actorFor(staff), data.id);
}));
var adminGetCourses_createServerFn_handler = createServerRpc({
	id: "cf675f071443c5314f153150974d920be3113cb94e4f22da997476b8631c1ef3",
	name: "adminGetCourses",
	filename: "src/api/admin.ts"
}, (opts) => adminGetCourses.__executeServer(opts));
var adminGetCourses = createServerFn({ method: "GET" }).handler(adminGetCourses_createServerFn_handler, async () => {
	await guard("content");
	return repository().adminListCourses();
});
var adminSaveCourse_createServerFn_handler = createServerRpc({
	id: "cd6cf5656b4923357820f5760237fc0d1e124362f9e11f60bbf21d14f6dba08e",
	name: "adminSaveCourse",
	filename: "src/api/admin.ts"
}, (opts) => adminSaveCourse.__executeServer(opts));
var adminSaveCourse = createServerFn({ method: "POST" }).validator((input) => input).handler(adminSaveCourse_createServerFn_handler, async ({ data }) => attempt("content", async (staff) => {
	const values = courseInputSchema.parse(data.values);
	await repository().saveCourse(actorFor(staff), values, data.id);
}));
var adminDeleteCourse_createServerFn_handler = createServerRpc({
	id: "c70b7aef573df5ae850bebc7b2db453c996ffdc1ee1b9daa0df88fea2f728c2b",
	name: "adminDeleteCourse",
	filename: "src/api/admin.ts"
}, (opts) => adminDeleteCourse.__executeServer(opts));
var adminDeleteCourse = createServerFn({ method: "POST" }).validator((input) => input).handler(adminDeleteCourse_createServerFn_handler, async ({ data }) => attempt("content", async (staff) => {
	await repository().deleteCourse(actorFor(staff), data.id);
}));
var adminGetStories_createServerFn_handler = createServerRpc({
	id: "dec3a489e6495bf8383739e7af50d6aea61c850e949f560ead51486beef78201",
	name: "adminGetStories",
	filename: "src/api/admin.ts"
}, (opts) => adminGetStories.__executeServer(opts));
var adminGetStories = createServerFn({ method: "GET" }).handler(adminGetStories_createServerFn_handler, async () => {
	await guard("content");
	return repository().adminListStories();
});
var adminSaveStory_createServerFn_handler = createServerRpc({
	id: "0d9b8cb687dc9b3506e16f53bb96b68399ee664b7eebc4e8fa50438c5f417c92",
	name: "adminSaveStory",
	filename: "src/api/admin.ts"
}, (opts) => adminSaveStory.__executeServer(opts));
var adminSaveStory = createServerFn({ method: "POST" }).validator((input) => input).handler(adminSaveStory_createServerFn_handler, async ({ data }) => attempt("content", async (staff) => {
	const values = storyInputSchema.parse(data.values);
	await repository().saveStory(actorFor(staff), values, data.id);
}));
var adminDeleteStory_createServerFn_handler = createServerRpc({
	id: "924cdfb614e6e4c4a3eae5c5d9804c774ae93ac4e25112ad1f3d7f51b86a9b15",
	name: "adminDeleteStory",
	filename: "src/api/admin.ts"
}, (opts) => adminDeleteStory.__executeServer(opts));
var adminDeleteStory = createServerFn({ method: "POST" }).validator((input) => input).handler(adminDeleteStory_createServerFn_handler, async ({ data }) => attempt("content", async (staff) => {
	await repository().deleteStory(actorFor(staff), data.id);
}));
var adminGetPages_createServerFn_handler = createServerRpc({
	id: "8c6e8e6806223e802b3ce057ac8339ce7dddb124324efdd2bede3c6ad6c33116",
	name: "adminGetPages",
	filename: "src/api/admin.ts"
}, (opts) => adminGetPages.__executeServer(opts));
var adminGetPages = createServerFn({ method: "GET" }).handler(adminGetPages_createServerFn_handler, async () => {
	await guard("content");
	const current = await dictionaryFor("en");
	return pageFields.map((field) => ({
		...field,
		value: current[field.source] ?? field.source
	}));
});
var adminPublishPage_createServerFn_handler = createServerRpc({
	id: "18203a3908b2276b87f714e1427ebb6edd458ce7f66d6b6497e30136d23d4f55",
	name: "adminPublishPage",
	filename: "src/api/admin.ts"
}, (opts) => adminPublishPage.__executeServer(opts));
var adminPublishPage = createServerFn({ method: "POST" }).validator((input) => input).handler(adminPublishPage_createServerFn_handler, async ({ data }) => attempt("content", async (staff) => {
	const { id, value } = pageChange.parse(data);
	await correct("en", id, value);
	if (repository().persistent) await serviceClient().from("audit_log").insert({
		actor: staff.id,
		action: "page.publish",
		entity: "pages",
		entity_id: id
	});
}));
var adminGetSettings_createServerFn_handler = createServerRpc({
	id: "524c3a227719e2ab233979efc70bf481e6e4890a0f7d43b794de01a5860c7cbb",
	name: "adminGetSettings",
	filename: "src/api/admin.ts"
}, (opts) => adminGetSettings.__executeServer(opts));
var adminGetSettings = createServerFn({ method: "GET" }).handler(adminGetSettings_createServerFn_handler, async () => {
	const staff = await guard("content");
	return {
		...await repository().getSettings(),
		canApprove: staff.role === "super_admin"
	};
});
var adminSaveSettings_createServerFn_handler = createServerRpc({
	id: "e3fbe87b4d8f0bced34e6d6deb720387fbab726cefb505b31a43abf6374ae812",
	name: "adminSaveSettings",
	filename: "src/api/admin.ts"
}, (opts) => adminSaveSettings.__executeServer(opts));
var adminSaveSettings = createServerFn({ method: "POST" }).validator((input) => input).handler(adminSaveSettings_createServerFn_handler, async ({ data }) => attempt("content", async (staff) => {
	const values = settingsSchema.parse(data);
	if (staff.role !== "super_admin") {
		const prior = await repository().getSettings();
		values.retention = prior.retention;
		values.retentionDays = prior.retentionDays;
		values.intakeApproved = prior.intakeApproved;
	}
	if (values.intakeApproved && !values.retention) throw new Error("Enter the approved retention terms before enabling submissions.");
	await repository().saveSettings(actorFor(staff), values);
}));
var adminGetDestinations_createServerFn_handler = createServerRpc({
	id: "371d5682f376fbf7691a411ab9258e032669944cc75bc287fcefd43d0bff24a2",
	name: "adminGetDestinations",
	filename: "src/api/admin.ts"
}, (opts) => adminGetDestinations.__executeServer(opts));
var adminGetDestinations = createServerFn({ method: "GET" }).handler(adminGetDestinations_createServerFn_handler, async () => {
	await guard("jobs");
	return repository().adminListDestinations();
});
var adminSaveDestination_createServerFn_handler = createServerRpc({
	id: "6aa58119ce2adfc06057b71f219378d83fbfc3442ec0b9f2d0dbfc5dbf6c5236",
	name: "adminSaveDestination",
	filename: "src/api/admin.ts"
}, (opts) => adminSaveDestination.__executeServer(opts));
var adminSaveDestination = createServerFn({ method: "POST" }).validator((input) => input).handler(adminSaveDestination_createServerFn_handler, async ({ data }) => attempt("jobs", async (staff) => {
	const values = destinationInputSchema.parse(data.values);
	await repository().saveDestination(actorFor(staff), values, data.id);
}));
var adminDeleteDestination_createServerFn_handler = createServerRpc({
	id: "2185b8effe2758622c2830117004bb539d851a993fee490a611191d5dc5e1b86",
	name: "adminDeleteDestination",
	filename: "src/api/admin.ts"
}, (opts) => adminDeleteDestination.__executeServer(opts));
var adminDeleteDestination = createServerFn({ method: "POST" }).validator((input) => input).handler(adminDeleteDestination_createServerFn_handler, async ({ data }) => attempt("jobs", async (staff) => {
	await repository().deleteDestination(actorFor(staff), data.id);
}));
var adminGetTradeGroups_createServerFn_handler = createServerRpc({
	id: "461cb768614316f00af4a2d2747915566549cc01945798d9e3e27dabfaa39b2b",
	name: "adminGetTradeGroups",
	filename: "src/api/admin.ts"
}, (opts) => adminGetTradeGroups.__executeServer(opts));
var adminGetTradeGroups = createServerFn({ method: "GET" }).handler(adminGetTradeGroups_createServerFn_handler, async () => {
	await guard("jobs");
	return repository().adminListTradeGroups();
});
var adminSaveTradeGroup_createServerFn_handler = createServerRpc({
	id: "89be0532fb7bdba5e11d839ab375dff2fd0e4c35ae04135a203f21512bb28ad1",
	name: "adminSaveTradeGroup",
	filename: "src/api/admin.ts"
}, (opts) => adminSaveTradeGroup.__executeServer(opts));
var adminSaveTradeGroup = createServerFn({ method: "POST" }).validator((input) => input).handler(adminSaveTradeGroup_createServerFn_handler, async ({ data }) => attempt("jobs", async (staff) => {
	const values = tradeGroupInputSchema.parse(data.values);
	await repository().saveTradeGroup(actorFor(staff), values, data.id);
}));
var adminGetMedia_createServerFn_handler = createServerRpc({
	id: "4cc38e2a90a565e1cd43830791c465d0b58175f9cfc72ada4b9ef573de70f65a",
	name: "adminGetMedia",
	filename: "src/api/admin.ts"
}, (opts) => adminGetMedia.__executeServer(opts));
var adminGetMedia = createServerFn({ method: "GET" }).handler(adminGetMedia_createServerFn_handler, async () => {
	await guard("content");
	return repository().adminListMedia();
});
var adminSaveMedia_createServerFn_handler = createServerRpc({
	id: "f82a98a323fbd07cba40fe4a7a702288c77a6ef7bd5bf5c2e9c6a80ebd42e46a",
	name: "adminSaveMedia",
	filename: "src/api/admin.ts"
}, (opts) => adminSaveMedia.__executeServer(opts));
var adminSaveMedia = createServerFn({ method: "POST" }).validator((form) => form).handler(adminSaveMedia_createServerFn_handler, async ({ data: form }) => attempt("content", async (staff) => {
	const file = form.get("file");
	let upload = null;
	if (file instanceof File && file.size > 0) {
		if (file.size > 4194304) throw new Error("That image is larger than 4 MB.");
		if (!file.type.startsWith("image/")) throw new Error("Upload an image file.");
		upload = {
			name: file.name,
			type: file.type,
			size: file.size,
			bytes: new Uint8Array(await file.arrayBuffer())
		};
	}
	if (upload && !validUpload(upload, "image")) throw new Error("Choose a valid JPEG, PNG or WebP image.");
	const id = String(form.get("id") ?? "") || void 0;
	if (!id && !upload) throw new Error("Choose an image to upload.");
	await repository().saveMedia(actorFor(staff), mediaInputSchema.parse({
		category: form.get("category"),
		alt: form.get("alt"),
		caption: form.get("caption") || "",
		videoUrl: form.get("videoUrl") || "",
		published: form.get("published") === "true"
	}), upload, id);
}));
var adminDeleteMedia_createServerFn_handler = createServerRpc({
	id: "6433e41db348a71c2e610263a255ae13eaf8de0f92aece0a36e1316f298373b6",
	name: "adminDeleteMedia",
	filename: "src/api/admin.ts"
}, (opts) => adminDeleteMedia.__executeServer(opts));
var adminDeleteMedia = createServerFn({ method: "POST" }).validator((input) => input).handler(adminDeleteMedia_createServerFn_handler, async ({ data }) => attempt("content", async (staff) => {
	await repository().deleteMedia(actorFor(staff), data.id);
}));
var adminAuditLog_createServerFn_handler = createServerRpc({
	id: "d2717804ed6c99ace09eff09284f7c57d779e1e43b20b3f76a2263a43e91de52",
	name: "adminAuditLog",
	filename: "src/api/admin.ts"
}, (opts) => adminAuditLog.__executeServer(opts));
var adminAuditLog = createServerFn({ method: "GET" }).handler(adminAuditLog_createServerFn_handler, async () => {
	await guard("staff");
	if (!repository().persistent) return [];
	const { data, error } = await serviceClient().from("audit_log").select("id,action,entity,actor,created_at").order("created_at", { ascending: false }).limit(100);
	if (error) throw new Error("Could not load the audit history.");
	return data ?? [];
});
var adminGetStaff_createServerFn_handler = createServerRpc({
	id: "66d96f3e6bc84df7570f3465cd20ae127bb4d6fdeb21addb4827972e9966a41b",
	name: "adminGetStaff",
	filename: "src/api/admin.ts"
}, (opts) => adminGetStaff.__executeServer(opts));
var adminGetStaff = createServerFn({ method: "GET" }).handler(adminGetStaff_createServerFn_handler, async () => {
	await guard("staff");
	return repository().listStaff();
});
var adminSetStaffRole_createServerFn_handler = createServerRpc({
	id: "190297f00c9b06ebcad9178b0ea6a6e007f6baa302fdb6a93e4e1fa3d9bb1ff1",
	name: "adminSetStaffRole",
	filename: "src/api/admin.ts"
}, (opts) => adminSetStaffRole.__executeServer(opts));
var adminSetStaffRole = createServerFn({ method: "POST" }).validator((input) => objectType({
	id: stringType().min(1).max(64),
	role: enumType([
		"super_admin",
		"recruitment_officer",
		"content_editor",
		"translation_reviewer"
	]),
	active: booleanType()
}).parse(input)).handler(adminSetStaffRole_createServerFn_handler, async ({ data }) => attempt("staff", async (staff) => {
	if (staff.id === data.id && (data.role !== "super_admin" || !data.active)) throw new Error("You cannot remove your own administrator role.");
	await repository().setStaffRole(actorFor(staff), data.id, data.role, data.active);
}));
var acceptStaffInvitation_createServerFn_handler = createServerRpc({
	id: "83b8209d216239047c73544a3f99d706414514e74e873b771733bc59ae1cdd55",
	name: "acceptStaffInvitation",
	filename: "src/api/admin.ts"
}, (opts) => acceptStaffInvitation.__executeServer(opts));
var acceptStaffInvitation = createServerFn({ method: "POST" }).validator((value) => value).handler(acceptStaffInvitation_createServerFn_handler, async ({ data }) => {
	try {
		const { activateFirstStaff } = await import("./first-staff-BIw9brvv.mjs");
		if (await activateFirstStaff(data)) return { ok: true };
	} catch {}
	return {
		ok: false,
		message: "Unable to activate. Check the invitation, email address and password, or sign in if already activated."
	};
});
//#endregion
export { acceptStaffInvitation_createServerFn_handler, adminAuditLog_createServerFn_handler, adminCvLink_createServerFn_handler, adminDeleteApplication_createServerFn_handler, adminDeleteCourse_createServerFn_handler, adminDeleteDestination_createServerFn_handler, adminDeleteEnquiry_createServerFn_handler, adminDeleteJob_createServerFn_handler, adminDeleteMedia_createServerFn_handler, adminDeleteNotice_createServerFn_handler, adminDeleteStory_createServerFn_handler, adminGetApplication_createServerFn_handler, adminGetApplications_createServerFn_handler, adminGetCourses_createServerFn_handler, adminGetDestinations_createServerFn_handler, adminGetEnquiries_createServerFn_handler, adminGetJobs_createServerFn_handler, adminGetMedia_createServerFn_handler, adminGetNotices_createServerFn_handler, adminGetPages_createServerFn_handler, adminGetSettings_createServerFn_handler, adminGetStaff_createServerFn_handler, adminGetStories_createServerFn_handler, adminGetTradeGroups_createServerFn_handler, adminPublishPage_createServerFn_handler, adminSaveCourse_createServerFn_handler, adminSaveDestination_createServerFn_handler, adminSaveJob_createServerFn_handler, adminSaveMedia_createServerFn_handler, adminSaveNotice_createServerFn_handler, adminSaveSettings_createServerFn_handler, adminSaveStory_createServerFn_handler, adminSaveTradeGroup_createServerFn_handler, adminSetEnquiryHandled_createServerFn_handler, adminSetStaffRole_createServerFn_handler, adminSetStage_createServerFn_handler, adminSignIn_createServerFn_handler, adminSignOut_createServerFn_handler, getSession_createServerFn_handler, getStats_createServerFn_handler };
