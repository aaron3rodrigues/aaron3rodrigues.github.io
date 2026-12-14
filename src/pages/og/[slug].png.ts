import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import sharp from 'sharp';
import { resolve } from 'node:path';
import { ogPng } from '../../lib/og';
import { site } from '../../data/site';

export const getStaticPaths: GetStaticPaths = async () => {
  const projects = await getCollection('projects');
  return [
    ...projects.map((p) => ({ params: { slug: p.data.slug }, props: { kind: 'project' as const, d: p.data } })),
    { params: { slug: 'default' }, props: { kind: 'default' as const } },
  ];
};

export const GET: APIRoute = async ({ props }) => {
  let png: Buffer;
  if (props.kind === 'project' && props.d.slug === 'storm-atlas') {
    // Storm Atlas: the 1938 replay map itself.
    const src = resolve(process.cwd(), 'src/assets/projects/storm-atlas/replay.jpg');
    png = await sharp(src).resize(1200, 630, { fit: 'cover', position: 'top' }).png().toBuffer();
  } else if (props.kind === 'project') {
    png = await ogPng({ kicker: `Aaron Rodrigues · ${props.d.date_label}`, title: props.d.title, metric: props.d.headline_metric, label: props.d.headline_label });
  } else {
    png = await ogPng({ kicker: 'Actuarial portfolio', title: site.name, label: site.positioning });
  }
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
