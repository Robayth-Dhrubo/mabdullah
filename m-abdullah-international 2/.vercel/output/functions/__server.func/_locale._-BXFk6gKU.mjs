import { Q as notFound, v as lazyRouteComponent, y as createFileRoute } from "./_libs/@tanstack/react-router+[...].mjs";
import { a as jobs_slugLoader, c as success_storiesLoader, i as jobs_indexLoader, l as trainingLoader, n as galleryLoader, o as loadCountry, s as noticesLoader, t as applyLoader } from "./_ssr/page-loaders-C89xkStj.mjs";
import { t as AboutPage } from "./_ssr/about-Dyh9WEKs.mjs";
import { t as AchievementsPage } from "./_ssr/achievements-DZTgC_A_.mjs";
import { t as ApplyPage } from "./_ssr/apply-Baf8HY1p.mjs";
import { t as ChecklistPage } from "./_ssr/checklist-DH5Xs-Do.mjs";
import { t as ContactPage } from "./_ssr/contact-DCt_1Q7y.mjs";
import { t as CountriesPage } from "./_ssr/countries-Duc9RpsT.mjs";
import { t as EthicalPage } from "./_ssr/ethical-recruitment-D8RpWPFR.mjs";
import { t as EmployersPage } from "./_ssr/for-employers-BAq_9S-I.mjs";
import { t as GalleryPage } from "./_ssr/gallery-6KG1l5Va.mjs";
import { t as NoticesPage } from "./_ssr/notices-DEqJprOq.mjs";
import { t as PrivacyPage } from "./_ssr/privacy-BVgzHiob.mjs";
import { t as ProcessPage } from "./_ssr/process-BeLyYafw.mjs";
import { t as RelatedBusinessesPage } from "./_ssr/related-businesses-CsD2h8oe.mjs";
import { t as RequestManpowerPage } from "./_ssr/request-manpower-B08Z0rk3.mjs";
import { n as ServicesPage } from "./_ssr/services-BiE1cjx2.mjs";
import { n as StatusPage } from "./_ssr/status-OFLFV7AB.mjs";
import { n as StoriesPage } from "./_ssr/success-stories-CF82PdDs.mjs";
import { n as TeamPage } from "./_ssr/team-BY2LY0Od.mjs";
import { n as TrainingPage } from "./_ssr/training-Cq1XZmMx.mjs";
import { t as CountryDetail } from "./_ssr/countries_._slug-CYIq6lOL.mjs";
import { t as JobDetailPage } from "./_ssr/jobs._slug-Ha6k3E_w.mjs";
import { t as JobsPage } from "./_ssr/jobs.index-DSKyeIwu.mjs";
import { r as loadNotice, t as NoticeDetail } from "./_ssr/notices_._slug-BuhSQqMX.mjs";
import { n as StoryDetail, r as loadStory } from "./_ssr/success-stories_._slug-Dd_9VopD.mjs";
import { r as loadCourse, t as CourseDetail } from "./_ssr/training_._slug-DNXtI9c-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_locale._-BXFk6gKU.js
var pages = {
	"/about": { view: AboutPage },
	"/achievements": { view: AchievementsPage },
	"/apply": {
		view: ApplyPage,
		load: applyLoader
	},
	"/checklist": { view: ChecklistPage },
	"/contact": { view: ContactPage },
	"/countries": {
		view: CountriesPage,
		detail: {
			view: CountryDetail,
			load: loadCountry
		}
	},
	"/ethical-recruitment": { view: EthicalPage },
	"/for-employers": { view: EmployersPage },
	"/gallery": {
		view: GalleryPage,
		load: galleryLoader
	},
	"/jobs": {
		view: JobsPage,
		load: jobs_indexLoader,
		detail: {
			view: JobDetailPage,
			load: jobs_slugLoader
		}
	},
	"/notices": {
		view: NoticesPage,
		load: noticesLoader,
		detail: {
			view: NoticeDetail,
			load: loadNotice
		}
	},
	"/privacy": { view: PrivacyPage },
	"/process": { view: ProcessPage },
	"/related-businesses": { view: RelatedBusinessesPage },
	"/request-manpower": { view: RequestManpowerPage },
	"/services": { view: ServicesPage },
	"/status": { view: StatusPage },
	"/success-stories": {
		view: StoriesPage,
		load: success_storiesLoader,
		detail: {
			view: StoryDetail,
			load: loadStory
		}
	},
	"/team": { view: TeamPage },
	"/training": {
		view: TrainingPage,
		load: trainingLoader,
		detail: {
			view: CourseDetail,
			load: loadCourse
		}
	}
};
function resolve(path) {
	const [section, slug, ...extra] = (path ?? "").split("/");
	const page = pages["/" + section];
	if (!page || extra.length || slug && !page.detail) throw notFound();
	const detail = page.detail;
	return slug && detail ? {
		view: detail.view,
		load: () => detail.load({ params: { slug } })
	} : page;
}
var $$splitComponentImporter = () => import("./_locale._-CK_1AA6U.mjs");
var Route = createFileRoute("/$locale/$")({
	loader: async ({ params }) => await resolve(params._splat).load?.() ?? null,
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { resolve as n, Route as t };
