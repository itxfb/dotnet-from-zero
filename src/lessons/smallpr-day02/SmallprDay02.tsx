/** Reviewable AI PRs Day 2 storyboard: "Split a Big AI Diff into Small Commits" (timed from cues in script.json). */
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

const CMDS = [
  'git add -N .    # see new files',
  'git add -p      # y = take, n = skip',
  'git commit -m "Rename total"',
  'git add -p      # the bug fix',
  'git commit -m "Fix rounding"',
  'git add -p      # the coupon',
  'git commit -m "Add coupon"',
];

const sh = (line: string): Tok[] => {
  const hash = line.indexOf('#');
  const cmd = hash < 0 ? line : line.slice(0, hash);
  const quote = cmd.indexOf('"');
  const out: Tok[] = [
    {t: 'git', c: SYN2.method},
    {t: cmd.slice(3, quote < 0 ? undefined : quote), c: SYN2.plain},
  ];
  if (quote >= 0) out.push({t: cmd.slice(quote), c: SYN2.string});
  if (hash >= 0) out.push({t: line.slice(hash), c: SYN2.comment});
  return out;
};

const FILE = 'split.sh';
const COMMAND = 'git log --oneline -3';
const OUTPUT = '9f3c2a1 (HEAD -> main) Add coupon\n4b7e0d9 Fix rounding\nc81a5f2 Rename total';
const RED = '#FF6B81';

/** Commit hashes are made up for the example: say so on screen. */
const ExampleNote: React.FC<{y: number; at: number; exit: number}> = ({y, at, exit}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        right: 72,
        top: y,
        fontFamily: FONT.display,
        fontWeight: 600,
        fontSize: 28,
        color: CONCEPT.api.main,
        opacity: ramp(frame, at, 8) * (1 - ramp(frame, exit, 8)),
      }}
    >
      example result
    </div>
  );
};

const Pill: React.FC<{label: string; value: string; color: string}> = ({label, value, color}) => (
  <div
    style={{
      width: 430,
      padding: '12px 0 14px',
      textAlign: 'center',
      borderRadius: 24,
      background: `linear-gradient(${hexA(color, 0.18)}, ${hexA(color, 0.18)}), ${C.inkDeep}`,
      border: `3px solid ${color}`,
      fontFamily: FONT.display,
      color: C.paper,
    }}
  >
    <div style={{fontSize: 28, fontWeight: 600, color}}>{label}</div>
    <div style={{fontSize: 52, fontWeight: 800, lineHeight: 1.15}}>{value}</div>
  </div>
);

/** Frame-0 payoff: hook, before/after, every command and the three commits they produce. */
const Payoff: React.FC<{exit: number}> = ({exit}) => {
  const frame = useCurrentFrame();
  const out = 1 - ramp(frame, exit, 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 40,
          width: 1000,
          top: 176,
          textAlign: 'center',
          fontFamily: FONT.display,
          fontWeight: 800,
          fontSize: 100,
          lineHeight: 1.1,
          color: C.paper,
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
          opacity: out,
        }}
      >
        Split giant
        <br />
        <span style={{color: CONCEPT.csharp.main}}>AI diffs</span>
      </div>
      <div style={{position: 'absolute', left: 40, width: 1000, top: 424, display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: out}}>
        <Pill label="BEFORE" value="1 giant diff" color={RED} />
        <div style={{fontFamily: FONT.display, fontWeight: 800, fontSize: 70, color: C.paper}}>→</div>
        <Pill label="AFTER" value="3 commits" color={CONCEPT.csharp.main} />
      </div>
      <Editor
        rect={{x: 40, y: 556, w: 1000, h: 598}}
        enter={-60}
        exit={exit}
        filename={FILE}
        lang="SH"
        command={COMMAND}
        lines={CMDS.map((t) => ({tokens: sh(t)}))}
        fontSize={31}
        lineHeight={37}
        rows={7}
        termHeight={226}
        outputSize={31}
        runs={[{at: -40, output: OUTPUT}]}
      />
      <ExampleNote y={946} at={-20} exit={exit} />
    </>
  );
};

/** What `git add -p` asks, one hunk at a time (the list of prompt letters is shortened with "…"). */
const HunkCard: React.FC<{at: number; yAt: number; nextAt: number; nAt: number; exit: number}> = (p) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < p.at) return null;
  const a = pop(frame, p.at, fps, 14, 150);
  const second = frame >= p.nextAt;
  const answer = second ? (frame >= p.nAt ? 'n' : '') : frame >= p.yAt ? 'y' : '';
  return (
    <div
      style={{
        position: 'absolute',
        left: 62,
        top: 688,
        width: 956,
        height: 212,
        boxSizing: 'border-box',
        padding: '18px 28px',
        borderRadius: 20,
        background: '#08081C',
        border: `3px solid ${second ? RED : CONCEPT.csharp.main}`,
        opacity: Math.min(1, a * 1.5) * (1 - ramp(frame, p.exit, 8)),
        transform: `translateY(${(1 - a) * 30}px)`,
        fontFamily: FONT.mono,
        fontSize: 33,
        lineHeight: '56px',
        whiteSpace: 'pre',
        color: C.paper,
      }}
    >
      <div style={{color: RED}}>{second ? '-const p = Math.floor(x);' : '-const t = calc(cart);'}</div>
      <div style={{color: CONCEPT.csharp.main}}>{second ? '+const p = Math.round(x);' : '+const total = calc(cart);'}</div>
      <div style={{color: CONCEPT.api.main}}>
        {second ? '(2/2)' : '(1/2)'} Stage this hunk [y,n,q,…]? <span style={{color: C.paper, fontWeight: 700}}>{answer}</span>
      </div>
    </div>
  );
};

/** Takeaway: each commit carries exactly one reason. */
const CommitCard: React.FC<{y: number; at: number; exit: number; msg: string; kind: string}> = (p) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < p.at) return null;
  const a = pop(frame, p.at, fps, 12, 140);
  return (
    <div
      style={{
        position: 'absolute',
        left: 120,
        top: p.y,
        width: 840,
        height: 150,
        boxSizing: 'border-box',
        padding: '0 40px',
        borderRadius: 30,
        background: C.inkRaised,
        border: `3px solid ${CONCEPT.csharp.main}`,
        transform: `scale(${a})`,
        opacity: Math.min(1, a * 1.5) * (1 - ramp(frame, p.exit, 8)),
        fontFamily: FONT.display,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div style={{fontSize: 52, fontWeight: 800, color: C.paper}}>{p.msg}</div>
      <div style={{fontSize: 40, fontWeight: 700, color: CONCEPT.csharp.main}}>{p.kind} ✓</div>
    </div>
  );
};

export const SmallprDay02: React.FC = () => {
  const {c, scene} = useCues();
  const code = scene('code');
  const recap = scene('recap');
  const outro = scene('outro');
  const frame = useCurrentFrame();

  const shots: ShotKey[] = [
    {at: 0, shot: 'code'},
    {at: recap.from - 6, shot: 'teach', dur: 26},
    {at: outro.from - 6, shot: 'outro', dur: 28},
  ];

  const run = c('runW') + 14;
  const starts: (number | 'chain')[] = [c('newW'), c('patchW'), c('commitW') - 4, c('fixW'), 'chain', c('couponW'), 'chain'];
  const cmds: EdLine[] = CMDS.map((t, i) => ({tokens: sh(t), typeAt: starts[i], speed: 0.6}));
  const highlights: EdHighlight[] = [
    {at: c('newW') + 22, until: c('patchW'), spans: [{row: 0, from: 8, to: 10}], tone: 'api'},
    {at: c('oneW'), until: c('commitW') - 4, spans: [{row: 1, from: 8, to: 10}], tone: 'api'},
    {at: c('commitW') + 18, until: c('fixW'), spans: [{row: 2, from: 0, to: 28}], tone: 'csharp'},
  ];

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'newW', pose: {point: [500, 400]}},
      {at: 'patchW', pose: {point: [500, 440]}},
      {at: 'yW', pose: {point: [500, 850]}},
      {at: 'commitW', pose: {point: [500, 490]}},
      {at: 'fixW', pose: {point: [500, 560]}},
      {at: 'runW', pose: {point: [500, 790]}},
      {at: 'threeW', pose: 'openToViewer'},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.3},
      {at: 'threeW', v: 0.9},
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
          rect={{x: 40, y: 270, w: 1000, h: 640}}
          enter={code.from}
          exit={code.to - 8}
          filename={FILE}
          lang="SH"
          command={COMMAND}
          lines={cmds}
          fontSize={33}
          lineHeight={44}
          rows={7}
          termHeight={226}
          outputSize={31}
          highlights={highlights}
          runs={[{at: run, output: OUTPUT}]}
        />
        <HunkCard at={c('patchW') + 14} yAt={c('yW')} nextAt={c('nW')} nAt={c('nW') + 7} exit={c('commitW') - 4} />
        <ExampleNote y={703} at={run + 14} exit={code.to - 8} />
        <div style={{opacity: 1 - ramp(frame, c('commitW') - 8, 8)}}>
          <Tag x={540} y={1050} at={c('oneW')} text="one change at a time" color={CONCEPT.csharp.main} size={44} />
        </div>
        <div style={{opacity: 1 - ramp(frame, code.to - 8, 8)}}>
          <Tag x={540} y={1050} at={c('threeW')} text="three small commits" color={CONCEPT.csharp.main} size={46} />
        </div>
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <CommitCard y={360} at={c('tkW') - 4} exit={recap.to - 8} msg="Rename total" kind="rename" />
        <CommitCard y={540} at={c('tkW') + 3} exit={recap.to - 8} msg="Fix rounding" kind="bug fix" />
        <CommitCard y={720} at={c('tkW') + 10} exit={recap.to - 8} msg="Add coupon" kind="feature" />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-40px) scale(0.82)', transformOrigin: '50% 0'}}>
          <EndCard day={2} nextDay={3} nextTitle="PR Template" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={530} at={c('qW')} text="By hand or agent?" color={CONCEPT.csharp.main} size={62} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[code.from - 4, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['yW', 'nW', 'threeW', 'tkW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {editorKeyFrames(cmds)
        .filter((_, i) => i % 3 === 0)
        .map((f) => (
          <Sfx key={`k${f}`} at={f} name="key1" volume={0.18} />
        ))}
      <Sfx at={run} name="key1" volume={0.35} />
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
