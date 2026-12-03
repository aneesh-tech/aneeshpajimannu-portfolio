import { readFileSync } from 'node:fs';
import { parse } from 'yaml';

export type Site = {
  first_name: string;
  last_name: string;
  tagline_label?: string;
  year?: string | number;
  facts?: { label: string; value: string }[];
  portrait?: string;
  hero_cutout?: string;
  about_short?: string;
  contact_heading?: string;
  email?: string;
  links?: { label: string; url: string }[];
  domain?: string;
};

export function getSite(): Site {
  return parse(readFileSync('content/site.yml', 'utf8')) as Site;
}
