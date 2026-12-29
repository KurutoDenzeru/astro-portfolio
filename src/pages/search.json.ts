import { buildTagOptions } from "@lib/simpleIconTags";
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

export const prerender = true;

export const GET: APIRoute = async () => {
  const projects = await getCollection("projects");
  const sorted = [...projects].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  const tagOptions = buildTagOptions(
    [...new Set(sorted.flatMap((project) => project.data.tags))].sort((a, b) => a.localeCompare(b)),
  );
  const entries = sorted.map((project) => ({
    href: `/${project.collection}/${project.id}`,
    id: project.id,
    summary: project.data.summary,
    tags: project.data.tags,
    title: project.data.title,
    draft: project.data.draft ?? false,
  }));

  return new Response(JSON.stringify({ projects: entries, tagOptions }), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
