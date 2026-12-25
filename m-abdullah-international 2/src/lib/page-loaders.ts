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
} from "@/api/public";

export const indexLoader = () => getHomeUpdates();

export async function loadCountry({ params }: { params: { slug: string } }) {
  const country = (await getDestinations()).find((c) => c.slug === params.slug);
  if (!country) throw notFound();
  const [{ jobs, sample }, { notices }] = await Promise.all([
    getJobs({ data: { includeClosed: true } }),
    getNotices(),
  ]);
  const localJobs = jobs.filter(
    (job) => job.countrySlug === country.slug && job.status !== "draft",
  );
  const archive = localJobs.filter((job) => job.status === "closed");
  return {
    country,
    notices: notices.filter(
      (n) => n.countrySlug === country.slug || n.country === country.name,
    ),
    sample,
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
  return { job, others: all.jobs, sample: all.sample };
};

export const noticesLoader = () => getNotices();

export const trainingLoader = () => getCourses();

export const success_storiesLoader = () => getStories();

export const galleryLoader = () => getGallery();

export const applyLoader = async () => {
  const { jobs, sample } = await getJobs({ data: { includeClosed: false } });
  return sample ? [] : jobs;
};
