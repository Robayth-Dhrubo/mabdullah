/**
 * Route loaders, kept out of the page files.
 *
 * Each public page is mounted twice — at /x and at /bn/x — and both mounts
 * need the same loader. Sharing it from here keeps the two in step and keeps
 * the page files exporting components only.
 */

import { notFound } from "@tanstack/react-router";

import {
  getCourses,
  getGallery,
  getJobBySlug,
  getJobs,
  getNotices,
  getStories,
} from "@/api/public";

export const indexLoader = () => getJobs({ data: { includeClosed: false } });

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
