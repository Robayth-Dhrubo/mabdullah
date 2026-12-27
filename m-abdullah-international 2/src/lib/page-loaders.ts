/**
 * Route loaders, kept out of the page files.
 *
 * Public pages share the same loaders across languages. Keeping the loaders
 * here lets each page export just its route and component.
 */

import { notFound } from "@tanstack/react-router";

import {
  getHomeUpdates,
  getCourses,
  getDestinations,
  getGallery,
  getJobBySlug,
  getJobs,
  getNotices,
  getStories,
  getTeam,
} from "@/api/public";

export const indexLoader = () => getHomeUpdates();

export async function loadCountry({ params }: { params: { slug: string } }) {
  const destinations = await getDestinations();
  const country = destinations.find((c) => c.slug === params.slug);
  if (!country) throw notFound();
  const [jobs, notices] = await Promise.all([
    getJobs({ data: { includeClosed: true } }),
    getNotices(),
  ]);
  const localJobs = jobs.filter(
    (job) => job.countrySlug === country.slug && job.status !== "draft",
  );
  const archive = localJobs.filter((job) => job.status === "closed");
  // The same region first, then the rest of the list.
  const others = destinations.filter((c) => c.slug !== country.slug);
  const nearby = [
    ...others.filter((c) => c.region === country.region),
    ...others.filter((c) => c.region !== country.region),
  ].slice(0, 3);
  return {
    country,
    nearby,
    notices: notices.filter(
      (n) => n.countrySlug === country.slug || n.country === country.name,
    ),
    jobs: localJobs.filter((job) => job.status !== "closed"),
    archiveCount: archive.length,
    archiveCountry: archive[0]?.country,
  };
}

export const jobs_indexLoader = () =>
  getJobs({ data: { includeClosed: true } });

export const jobs_slugLoader = async ({
  params,
}: {
  params: { slug: string };
}) => {
  const [job, all] = await Promise.all([
    getJobBySlug({ data: { slug: params.slug } }),
    getJobs({ data: { includeClosed: false } }),
  ]);
  if (!job) throw notFound();
  return { job, others: all };
};

export const noticesLoader = () => getNotices();

export const trainingLoader = () => getCourses();

export const success_storiesLoader = () => getStories();

export const teamLoader = () => getTeam();

export const galleryLoader = () => getGallery();

export const applyLoader = () => getJobs({ data: { includeClosed: false } });
