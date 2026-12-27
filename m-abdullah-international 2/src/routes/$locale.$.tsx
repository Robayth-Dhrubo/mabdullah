import { createFileRoute, notFound } from "@tanstack/react-router";
import { type ComponentType } from "react";
import { type publicPaths } from "@/lib/sitemap";
import * as loaders from "@/lib/page-loaders";
import { AboutPage } from "./about";
import { AchievementsPage } from "./achievements";
import { ApplyPage } from "./apply";
import { ChecklistPage } from "./checklist";
import { ContactPage } from "./contact";
import { CountriesPage } from "./countries";
import { CountryDetail } from "./countries_.$slug";
import { EthicalPage } from "./ethical-recruitment";
import { EmployersPage } from "./for-employers";
import { GalleryPage } from "./gallery";
import { JobDetailPage } from "./jobs.$slug";
import { JobsPage } from "./jobs.index";
import { NoticesPage } from "./notices";
import { loadNotice, NoticeDetail } from "./notices_.$slug";
import { PrivacyPage } from "./privacy";
import { ProcessPage } from "./process";
import { RelatedBusinessesPage } from "./related-businesses";
import { RequestManpowerPage } from "./request-manpower";
import { ServicesPage } from "./services";
import { StatusPage } from "./status";
import { StoriesPage } from "./success-stories";
import { loadStory, StoryDetail } from "./success-stories_.$slug";
import { TeamPage } from "./team";
import { TrainingPage } from "./training";
import { loadCourse, CourseDetail } from "./training_.$slug";

// Reuse the actual public loaders, including their publication and expiry
// checks. This never matches an internal or staff URL.
type Path = Exclude<(typeof publicPaths)[number], "/">;
type Page = {
  view: ComponentType;
  load?: () => Promise<unknown>;
  detail?: {
    view: ComponentType;
    load: (arg: { params: { slug: string } }) => Promise<unknown>;
  };
};
const pages: Record<Path, Page> = {
  "/about": { view: AboutPage },
  "/achievements": { view: AchievementsPage },
  "/apply": { view: ApplyPage, load: loaders.applyLoader },
  "/checklist": { view: ChecklistPage },
  "/contact": { view: ContactPage },
  "/countries": {
    view: CountriesPage,
    detail: { view: CountryDetail, load: loaders.loadCountry },
  },
  "/ethical-recruitment": { view: EthicalPage },
  "/for-employers": { view: EmployersPage },
  "/gallery": { view: GalleryPage, load: loaders.galleryLoader },
  "/jobs": {
    view: JobsPage,
    load: loaders.jobs_indexLoader,
    detail: { view: JobDetailPage, load: loaders.jobs_slugLoader },
  },
  "/notices": {
    view: NoticesPage,
    load: loaders.noticesLoader,
    detail: { view: NoticeDetail, load: loadNotice },
  },
  "/privacy": { view: PrivacyPage },
  "/process": { view: ProcessPage },
  "/related-businesses": { view: RelatedBusinessesPage },
  "/request-manpower": { view: RequestManpowerPage },
  "/services": { view: ServicesPage },
  "/status": { view: StatusPage },
  "/success-stories": {
    view: StoriesPage,
    load: loaders.success_storiesLoader,
    detail: { view: StoryDetail, load: loadStory },
  },
  "/team": { view: TeamPage, load: loaders.teamLoader },
  "/training": {
    view: TrainingPage,
    load: loaders.trainingLoader,
    detail: { view: CourseDetail, load: loadCourse },
  },
};
function resolve(path: string | undefined) {
  const [section, slug, ...extra] = (path ?? "").split("/");
  const page = pages[("/" + section) as Path];
  if (!page || extra.length || (slug && !page.detail)) throw notFound();
  const detail = page.detail;
  return slug && detail
    ? { view: detail.view, load: () => detail.load({ params: { slug } }) }
    : page;
}
export const Route = createFileRoute("/$locale/$")({
  loader: async ({ params }) => (await resolve(params._splat).load?.()) ?? null,
  component: LocalePage,
});
function LocalePage() {
  const { _splat } = Route.useParams();
  const View = resolve(_splat).view;
  return <View key={_splat} />;
}
