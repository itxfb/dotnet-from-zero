/** Reviewable AI PRs Day 6 storyboard: "Ship a Big Feature as Stacked PRs" (timed from cues in script.json). */
import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Captions} from '../../components/Captions';
import {Editor, editorKeyFrames, EdHighlight, EdLine, SYN2} from '../../components/Editor';
import type {Tok} from '../../components/CodeEditor';
import {EndCard} from '../../components/EndCard';
import {Direction} from '../../components/instructor/Instructor';
import {Tag} from '../../components/Module';
import {SeriesBadge} from '../../components/SeriesBadge';
import {Studio} from '../../components/Studio';
import {Sfx, ShotKey, ShotProvider, Within} from '../../engine/direction';
import {CueRef, getScene, pop, ramp, resolveCue, useTimeline} from '../../engine/timeline';
import {C, CONCEPT, FONT, hexA} from '../../theme';

const useCues = () => {
  const tl = useTimeline();
  return {c: (r: CueRef) => resolveCue(tl, r), scene: (id: string) => getScene(tl, id)};
};

/** The commands, exactly as a viewer should type them (AI changes are in db/, api/ and ui/). */
const SH = [
  'gh extension install github/gh-stack',
  'gh stack init db',
  'git add db && git commit -m "Add table"',
  'gh stack add api',
  'git add api && git commit -m "Add endpoint"',
  'gh stack add ui',
  'git add ui && git commit -m "Add page"',
  'gh stack submit --auto --open',
];

const sh = (line: string): Tok[] =>
  (line.match(/"[^"]*"|--[\w-]+|&&|\s+|[^\s"]+/g) ?? []).map((t) => ({
    t,
    c: t.startsWith('"') ? SYN2.string : t === 'gh' || t === 'git' ? SYN2.keyword : t.startsWith('--') ? SYN2.number : t === '&&' ? SYN2.punct : SYN2.plain,
  }));

const OUTPUT = '✓ Created PR #41 for db\n✓ Created PR #42 for api\n✓ Created PR #43 for ui\n✓ Stack created on GitHub with 3 PRs';

const EDITOR = {
  filename: 'terminal commands',
  lang: 'SH',
  command: 'gh stack submit --auto --open',
  fontSize: 33,
  rows: 8,
  commandSize: 29,
  outputSize: 30,
  termHeight: 260,
};

const LAYERS = [
  {branch: 'db', pr: '#41', title: 'Add table', base: 'main', size: '+90', color: CONCEPT.csharp.main},
  {branch: 'api', pr: '#42', title: 'Add endpoint', base: 'db', size: '+210', color: CONCEPT.dotnet.main},
  {branch: 'ui', pr: '#43', title: 'Add page', base: 'api', size: '+180', color: CONCEPT.api.main},
];

/** The stack, bottom layer at the bottom, next to the webcam card. */
const Stack: React.FC<{born: number[]; linked: number; sizes: number; order: number; exit: number}> = (p) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      {LAYERS.map((l, i) => {
        if (frame < p.born[i]) return null;
        const a = pop(frame, p.born[i], fps, 13, 150);
        const isPr = frame >= p.linked + i * 5;
        const showOrder = frame >= p.order + i * 8;
        return (
          <div
            key={l.branch}
            style={{
              position: 'absolute',
              left: 466,
              top: 1300 + (2 - i) * 142,
              width: 584,
              height: 128,
              boxSizing: 'border-box',
              padding: '0 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderRadius: 26,
              background: `linear-gradient(${hexA(l.color, 0.16)}, ${hexA(l.color, 0.16)}), ${C.inkRaised}`,
              border: `3px solid ${l.color}`,
              fontFamily: FONT.display,
              color: C.paper,
              transform: `translateY(${(1 - a) * 40}px) scale(${0.85 + 0.15 * a})`,
              opacity: Math.min(1, a * 1.5) * (1 - ramp(frame, p.exit, 8)),
            }}
          >
            <div>
              <div style={{fontSize: 42, fontWeight: 800}}>{isPr ? `${l.pr} ${l.title}` : `branch ${l.branch}`}</div>
              <div style={{fontSize: 31, fontWeight: 600, color: l.color}}>{isPr ? `${l.branch} → ${l.base}` : l.title}</div>
            </div>
            {showOrder ? (
              <div style={{width: 74, height: 74, borderRadius: 37, background: l.color, color: '#160F33', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, fontWeight: 800}}>
                {i + 1}
              </div>
            ) : frame >= p.sizes ? (
              <div style={{fontSize: 40, fontWeight: 800, color: l.color}}>{l.size}</div>
            ) : null}
          </div>
        );
      })}
    </>
  );
};

/** Frame-0 payoff: hook, every command, the result and the finished stack. */
const Payoff: React.FC<{exit: number}> = ({exit}) => {
  const frame = useCurrentFrame();
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 40,
          width: 1000,
          top: 188,
          textAlign: 'center',
          fontFamily: FONT.display,
          fontWeight: 800,
          fontSize: 82,
          whiteSpace: 'nowrap',
          color: C.paper,
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
          opacity: 1 - ramp(frame, exit, 10),
        }}
      >
        1 giant PR → <span style={{color: CONCEPT.csharp.main}}>3 small</span>
      </div>
      <Editor
        {...EDITOR}
        rect={{x: 20, y: 320, w: 1040, h: 784}}
        enter={-60}
        exit={exit}
        lines={SH.map((t) => ({tokens: sh(t)}))}
        lineHeight={50}
        runs={[{at: -40, output: OUTPUT}]}
      />
      <Stack born={[-30, -30, -30]} linked={-30} sizes={-30} order={1e6} exit={exit} />
    </>
  );
};

/** Takeaway: before and after. */
const Card: React.FC<{y: number; at: number; exit: number; who: string; does: string; color: string}> = (p) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < p.at) return null;
  const a = pop(frame, p.at, fps, 12, 140);
  return (
    <div
      style={{
        position: 'absolute',
        left: 90,
        top: p.y,
        width: 900,
        height: 220,
        boxSizing: 'border-box',
        padding: '0 46px',
        borderRadius: 34,
        background: `linear-gradient(${hexA(p.color, 0.14)}, ${hexA(p.color, 0.14)}), ${C.inkRaised}`,
        border: `3px solid ${p.color}`,
        transform: `scale(${a})`,
        opacity: Math.min(1, a * 1.5) * (1 - ramp(frame, p.exit, 8)),
        fontFamily: FONT.display,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div style={{fontSize: 52, fontWeight: 800, color: p.color, whiteSpace: 'nowrap'}}>{p.who}</div>
      <div style={{fontSize: 46, fontWeight: 700, color: C.paper, whiteSpace: 'nowrap'}}>{p.does}</div>
    </div>
  );
};

export const SmallprDay06: React.FC = () => {
  const {c, scene} = useCues();
  const code = scene('code');
  const recap = scene('recap');
  const outro = scene('outro');

  const shots: ShotKey[] = [
    {at: 0, shot: 'code'},
    {at: recap.from - 6, shot: 'teach', dur: 26},
    {at: outro.from - 6, shot: 'outro', dur: 28},
  ];

  const run = c('subW') + 14;
  // [typeAt, frames per character] per line.
  const typing: [number, number][] = [
    [c('instW') - 6, 0.6],
    [c('initW') - 4, 0.8],
    [c('dbW') - 6, 0.8],
    [c('apiW') - 4, 0.8],
    [c('apiC') - 8, 0.6],
    [c('uiW') - 6, 0.5],
    [c('uiW') + 6, 0.5],
    [c('subW') - 10, 0.6],
  ];
  const lines: EdLine[] = SH.map((t, i) => ({tokens: sh(t), typeAt: typing[i][0], speed: typing[i][1]}));
  const row = (r: number) => ({row: r, from: 0, to: SH[r].length});
  const highlights: EdHighlight[] = [
    {at: c('dbW') + 30, until: c('apiW') - 4, spans: [row(2)], tone: 'csharp'},
    {at: c('apiC') + 24, until: c('uiW') - 6, spans: [row(3), row(4)], tone: 'csharp'},
    {at: c('prsW'), until: code.to, spans: [row(7)], tone: 'api'},
  ];

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'instW', pose: {point: [400, 320]}},
      {at: 'dbW', pose: {point: [400, 500]}},
      {at: 'apiW', pose: {point: [400, 600]}},
      {at: 'uiW', pose: {point: [400, 700]}},
      {at: 'subW', pose: {point: [500, 900]}},
      {at: 'onlyW', pose: {point: [700, 1400]}},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.3},
      {at: 'prsW', v: 0.8},
      {at: recap.from, v: 0.5},
      {at: 'line:bye', v: 0.9},
    ],
    brows: [
      {at: 'hookW', v: 0.7, hold: 40},
      {at: 'line:q', v: 0.5, hold: 30},
    ],
  };

  return (
    <ShotProvider keys={shots}>
      <Studio direction={direction} />

      <Within from={0} to={code.from + 8}>
        <Payoff exit={code.from - 4} />
      </Within>

      <Within from={code.from} to={code.to + 6}>
        <Editor
          {...EDITOR}
          rect={{x: 20, y: 290, w: 1040, h: 784}}
          enter={code.from}
          exit={code.to - 8}
          lines={lines}
          lineHeight={50}
          highlights={highlights}
          runs={[{at: run, output: OUTPUT, lineAt: [run + 14, run + 20, run + 26, run + 34]}]}
        />
        <Stack born={[c('dbW') + 14, c('apiC') + 6, c('uiW') + 24]} linked={c('prsW') + 4} sizes={c('onlyW')} order={c('botW') - 6} exit={code.to - 8} />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Card y={420} at={c('tkW') - 4} exit={recap.to - 8} who="1 big feature" does="~480 lines" color={CONCEPT.api.main} />
        <Card y={690} at={c('threeW') - 4} exit={recap.to - 8} who="3 stacked PRs" does="one layer each" color={CONCEPT.csharp.main} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-40px) scale(0.82)', transformOrigin: '50% 0'}}>
          <EndCard day={6} nextDay={7} nextTitle="Rebase a Stack" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={530} at={c('qW')} text="layer or task?" color={CONCEPT.csharp.main} size={66} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[code.from - 4, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['prsW', 'botW', 'tkW', 'threeW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {editorKeyFrames(lines)
        .filter((_, i) => i % 3 === 0)
        .map((f) => (
          <Sfx key={`k${f}`} at={f} name="key1" volume={0.18} />
        ))}
      <Sfx at={run} name="key1" volume={0.35} />
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
