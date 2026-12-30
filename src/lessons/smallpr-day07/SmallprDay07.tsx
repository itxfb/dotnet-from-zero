/** Reviewable AI PRs Day 7 storyboard: "Rebase a Whole PR Stack in One Command" (timed from cues in script.json). */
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

/** The commands a viewer types after a review comment on the bottom PR of the Day 6 stack. */
const SH = [
  'git switch db',
  '# make the review fix, then:',
  'git commit -am "Fix column type"',
  'gh stack sync',
];

const sh = (line: string): Tok[] =>
  line.startsWith('#')
    ? [{t: line, c: SYN2.comment}]
    : (line.match(/"[^"]*"|-[\w-]+|\s+|[^\s"]+/g) ?? []).map((t) => ({
        t,
        c: t.startsWith('"') ? SYN2.string : t === 'gh' || t === 'git' ? SYN2.keyword : t.startsWith('-') ? SYN2.number : SYN2.plain,
      }));

/** Trimmed, simplified output of `gh stack sync` (message wording from the gh-stack source). */
const OUTPUT = 'Rebasing stack ...\n✓ Pushed 3 branches\n✓ PR #41 (db) — Open\n✓ PR #42 (api) — Open\n✓ PR #43 (ui) — Open\n✓ Stack synced';

/** The same command after PR #41 is merged: the merged branch is skipped. */
const MERGED_OUTPUT = 'Rebasing stack ...\nSkipping 1 merged branch\n✓ Pushed 2 branches\n✓ PR #42 (api) — Open\n✓ PR #43 (ui) — Open\n✓ Stack synced';

const EDITOR = {
  filename: 'terminal commands',
  lang: 'SH',
  command: 'gh stack sync',
  fontSize: 36,
  lineHeight: 58,
  rows: 4,
  commandSize: 30,
  outputSize: 32,
  termHeight: 360,
};

const LAYERS = [
  {branch: 'db', pr: '#41', base: 'main', color: CONCEPT.csharp.main},
  {branch: 'api', pr: '#42', base: 'db', color: CONCEPT.dotnet.main},
  {branch: 'ui', pr: '#43', base: 'api', color: CONCEPT.api.main},
];

type StackTimes = {asked: number; fixed: number; behind: number[]; rebased: number[]; merged: number; retarget: number};

/** The stack, bottom layer at the bottom, next to the webcam card; each card shows its current state. */
const Stack: React.FC<StackTimes & {born: number; exit: number}> = (p) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < p.born) return null;
  return (
    <>
      {LAYERS.map((l, i) => {
        const a = pop(frame, p.born + i * 4, fps, 13, 150);
        let state: {text: string; color: string; at: number} | null = null;
        if (i === 0) {
          if (frame >= p.merged) state = {text: 'merged ✓', color: CONCEPT.dotnet.main, at: p.merged};
          else if (frame >= p.fixed) state = {text: '+ fix', color: CONCEPT.csharp.main, at: p.fixed};
          else if (frame >= p.asked) state = {text: 'fix this', color: CONCEPT.warm.main, at: p.asked};
        } else {
          if (frame >= p.rebased[i - 1]) state = {text: 'rebased ✓', color: CONCEPT.csharp.main, at: p.rebased[i - 1]};
          else if (frame >= p.behind[i - 1]) state = {text: 'behind', color: CONCEPT.warm.main, at: p.behind[i - 1]};
        }
        const base = i === 1 && frame >= p.retarget ? 'main' : l.base;
        const s = state ? pop(frame, state.at, fps, 11, 170) : 0;
        const dim = i === 0 && frame >= p.merged ? 0.65 : 1;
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
              padding: '0 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderRadius: 26,
              background: `linear-gradient(${hexA(l.color, 0.16)}, ${hexA(l.color, 0.16)}), ${C.inkRaised}`,
              border: `3px solid ${l.color}`,
              fontFamily: FONT.display,
              color: C.paper,
              transform: `translateY(${(1 - a) * 40}px) scale(${0.85 + 0.15 * a})`,
              opacity: Math.min(1, a * 1.5) * (1 - ramp(frame, p.exit, 8)) * dim,
            }}
          >
            <div style={{whiteSpace: 'nowrap'}}>
              <div style={{fontSize: 42, fontWeight: 800}}>
                {l.pr} {l.branch}
              </div>
              <div style={{fontSize: 31, fontWeight: 600, color: l.color}}>
                {l.branch} → {base}
              </div>
            </div>
            {state ? (
              <div style={{padding: '8px 18px', borderRadius: 18, background: state.color, color: '#160F33', fontSize: 36, fontWeight: 800, whiteSpace: 'nowrap', transform: `scale(${s})`}}>
                {state.text}
              </div>
            ) : null}
          </div>
        );
      })}
    </>
  );
};

/** Frame-0 payoff: hook, the commands, the result and the synced stack. */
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
          fontSize: 74,
          whiteSpace: 'nowrap',
          color: C.paper,
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
          opacity: 1 - ramp(frame, exit, 10),
        }}
      >
        1 command, <span style={{color: CONCEPT.csharp.main}}>whole stack</span>
      </div>
      <Editor {...EDITOR} rect={{x: 20, y: 320, w: 1040, h: 724}} enter={-60} exit={exit} lines={SH.map((t) => ({tokens: sh(t)}))} runs={[{at: -40, output: OUTPUT}]} />
      <Stack born={-30} asked={-30} fixed={-30} behind={[-30, -30]} rebased={[-30, -30]} merged={1e6} retarget={1e6} exit={exit} />
    </>
  );
};

/** Takeaway: change a layer, then sync. */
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
      <div style={{fontSize: 42, fontWeight: 700, color: C.paper, whiteSpace: 'nowrap', fontFamily: FONT.mono}}>{p.does}</div>
    </div>
  );
};

export const SmallprDay07: React.FC = () => {
  const {c, scene} = useCues();
  const code = scene('code');
  const recap = scene('recap');
  const outro = scene('outro');

  const shots: ShotKey[] = [
    {at: 0, shot: 'code'},
    {at: recap.from - 6, shot: 'teach', dur: 26},
    {at: outro.from - 6, shot: 'outro', dur: 28},
  ];

  const run = c('syncW') + 30;
  // [typeAt, frames per character] per line.
  const typing: [number, number][] = [
    [c('swW') - 4, 1],
    [c('swW') + 16, 0.6],
    [c('comW') - 4, 0.7],
    [c('syncW'), 1.5],
  ];
  const lines: EdLine[] = SH.map((t, i) => ({tokens: sh(t), typeAt: typing[i][0], speed: typing[i][1]}));
  const row = (r: number) => ({row: r, from: 0, to: SH[r].length});
  const highlights: EdHighlight[] = [
    {at: c('comW') + 26, until: c('apiW') - 4, spans: [row(2)], tone: 'csharp'},
    {at: run, until: c('mergedW') - 4, spans: [row(3)], tone: 'csharp'},
    {at: c('againW'), until: code.to, spans: [row(3)], tone: 'csharp'},
  ];

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'revW', pose: {point: [600, 1640]}},
      {at: 'swW', pose: {point: [350, 420]}},
      {at: 'behW', pose: {point: [700, 1400]}},
      {at: 'syncW', pose: {point: [400, 600]}},
      {at: 'pushW', pose: {point: [500, 850]}},
      {at: 'mergedW', pose: {point: [600, 1640]}},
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
          rect={{x: 20, y: 320, w: 1040, h: 724}}
          enter={code.from}
          exit={code.to - 8}
          lines={lines}
          highlights={highlights}
          runs={[{at: run, output: OUTPUT, lineAt: [run + 14, c('pushW'), c('prsW'), c('prsW') + 5, c('prsW') + 10, c('prsW') + 20]}, {at: c('againW'), output: MERGED_OUTPUT}]}
        />
        <Stack
          born={code.from + 4}
          asked={c('revW')}
          fixed={c('comW') + 18}
          behind={[c('apiW'), c('apiW') + 8]}
          rebased={[c('rebW') + 4, c('rebW') + 18]}
          merged={c('mergedW')}
          retarget={c('againW') + 14}
          exit={code.to - 8}
        />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Card y={420} at={c('tkW') - 4} exit={recap.to - 8} who="Change a layer" does="git commit" color={CONCEPT.api.main} />
        <Card y={690} at={c('syncAllW') - 4} exit={recap.to - 8} who="Sync the stack" does="gh stack sync" color={CONCEPT.csharp.main} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-40px) scale(0.82)', transformOrigin: '50% 0'}}>
          <EndCard day={7} nextDay={8} nextTitle="Risky Files" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={530} at={c('qW')} text="rebase or merge?" color={CONCEPT.csharp.main} size={66} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[code.from - 4, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['revW', 'behW', 'rebW', 'mergedW', 'tkW', 'syncAllW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {editorKeyFrames(lines)
        .filter((_, i) => i % 3 === 0)
        .map((f) => (
          <Sfx key={`k${f}`} at={f} name="key1" volume={0.18} />
        ))}
      <Sfx at={run} name="key1" volume={0.35} />
      <Sfx at={c('againW')} name="key1" volume={0.35} />
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
