import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One file per section. Add a file here to add a section to the page.
const sections = defineCollection({
  loader: glob({ pattern: '*.md', base: 'content/sections' }),
  schema: z.object({
    title: z.string(),
    label: z.string().default(''),
    order: z.number().default(100),
    layout: z.enum(['text', 'list', 'cards', 'gallery']).default('text'),
    show_in_menu: z.boolean().default(true),
    hidden: z.boolean().default(false),
    button_label: z.string().optional(),
    button_link: z.string().optional(),
  }),
});

// One file per entry (a project, certification, hobby, photo...).
// `section` must match the file name of a section, e.g. "projects".
const entries = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'content/entries' }),
  schema: z.object({
    section: z.string(),
    title: z.string(),
    year: z.union([z.string(), z.number()]).optional(),
    kicker: z.string().optional(),
    summary: z.string().optional(),
    tags: z.array(z.string()).default([]),
    link: z.string().optional(),
    link_label: z.string().optional(),
    image: z.string().optional(),
    place: z.string().optional(),
    tall: z.boolean().default(false),
    order: z.number().optional(),
    hidden: z.boolean().default(false),
    // Project pages
    page: z.boolean().default(false),
    status: z.string().optional(),
    concepts: z.array(z.string()).default([]),
    demo: z.string().optional(),
    repo: z.string().optional(),
    cloud: z.string().optional(),
    cover: z.string().optional(),
  }),
});

export const collections = { sections, entries };
