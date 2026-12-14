// Build-time Open Graph images (1200x630): title + headline metric, in the site's type.
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const font = (p: string) => readFileSync(require.resolve(p));
const fonts = [
  { name: 'Archivo', data: font('@fontsource/archivo/files/archivo-latin-800-normal.woff'), weight: 800 as const, style: 'normal' as const },
  { name: 'Serif', data: font('@fontsource/source-serif-4/files/source-serif-4-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
];

const PAPER = '#f3f0e6', INK = '#101a14', MUTED = '#4b5d55', SIGNAL = '#d32d17', NIGHT = '#061d24';

const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } });

export async function ogPng(opts: { kicker: string; title: string; metric?: string; label?: string }): Promise<Buffer> {
  const tree = h('div', { width: 1200, height: 630, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', background: PAPER, padding: '64px 72px', borderTop: `18px solid ${INK}`, fontFamily: 'Serif', position: 'relative' }, [
    h('div', { display: 'flex', flexDirection: 'column' }, [
      h('div', { display: 'flex', alignItems: 'center', fontFamily: 'Archivo', fontSize: 26, letterSpacing: 2, textTransform: 'uppercase', color: MUTED }, [
        h('div', { width: 26, height: 26, background: SIGNAL, marginRight: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }, h('div', { width: 10, height: 10, background: NIGHT }, '')),
        opts.kicker,
      ]),
      h('div', { fontFamily: 'Archivo', fontSize: opts.title.length > 34 ? 60 : 76, lineHeight: 1.02, color: INK, marginTop: 28, letterSpacing: -1 }, opts.title),
    ]),
    opts.metric
      ? h('div', { display: 'flex', alignItems: 'flex-end', position: 'absolute', left: 72, right: 72, bottom: 56 }, [
          h('div', { fontFamily: 'Archivo', fontSize: 150, lineHeight: 1, color: SIGNAL, marginRight: 32 }, opts.metric),
          h('div', { fontSize: 30, lineHeight: 1.3, color: MUTED, flex: 1, paddingBottom: 10 }, opts.label ?? ''),
        ])
      : h('div', { fontSize: 40, color: MUTED, position: 'absolute', left: 72, bottom: 64, maxWidth: 1000 }, opts.label ?? ''),
  ]);
  const svg = await satori(tree as any, { width: 1200, height: 630, fonts });
  return new Resvg(svg).render().asPng();
}
