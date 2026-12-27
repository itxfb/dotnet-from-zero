/** Reviewable AI PRs Day 1 storyboard: "Tell Your Agent to Keep Diffs Small" (timed from cues in script.json). */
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

const RULES = [
  '# Keep diffs small',
  '- One task per change',
  '- Under 200 changed lines',
  '- No drive-by refactors',
  '- No reformatting untouched code',
  '- Too big? Stop and propose a split',
];

const md = (line: string): Tok[] =>
  line.startsWith('#') ? [{t: line, c: SYN2.type}] : [{t: '- ', c: SYN2.keyword}, {t: line.slice(2), c: SYN2.plain}];

const FILE = 'AGENTS.md';
const COMMAND = 'git diff --shortstat';
const OUTPUT = ' 2 files changed, 38 insertions(+), 6 deletions(-)';
const RED = '#FF6B81';

/** The numbers are one sample run, not a promise: say so on screen. */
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

/** Frame-0 payoff: hook, before/after, the whole rules file and the resulting diff size. */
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
        Shrink giant
        <br />
        <span style={{color: CONCEPT.csharp.main}}>AI diffs</span>
      </div>
      <div style={{position: 'absolute', left: 40, width: 1000, top: 424, display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: out}}>
        <Pill label="BEFORE" value="23 files" color={RED} />
        <div style={{fontFamily: FONT.display, fontWeight: 800, fontSize: 70, color: C.paper}}>→</div>
        <Pill label="AFTER" value="2 files" color={CONCEPT.csharp.main} />
      </div>
      <Editor
        rect={{x: 40, y: 560, w: 1000, h: 580}}
        enter={-60}
        exit={exit}
        filename={FILE}
        lang="MD"
        command={COMMAND}
        lines={RULES.map((t) => ({tokens: md(t)}))}
        fontSize={32}
        lineHeight={46}
        rows={6}
        termHeight={180}
        outputSize={31}
        runs={[{at: -40, output: OUTPUT}]}
      />
      <ExampleNote y={976} at={-20} exit={exit} />
    </>
  );
};

/** Takeaway: a short diff that gets read next to a wall of changes that gets skimmed. */
const DiffCard: React.FC<{x: number; at: number; exit: number; rows: number; color: string; title: string; verdict: string}> = (p) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < p.at) return null;
  const a = pop(frame, p.at, fps, 12, 140);
  return (
    <div
      style={{
        position: 'absolute',
        left: p.x,
        top: 340,
        width: 450,
        height: 640,
        borderRadius: 30,
        background: C.inkRaised,
        border: `3px solid ${p.color}`,
        transform: `scale(${a})`,
        opacity: Math.min(1, a * 1.5) * (1 - ramp(frame, p.exit, 8)),
        fontFamily: FONT.display,
        textAlign: 'center',
      }}
    >
      <div style={{marginTop: 24, fontSize: 40, fontWeight: 700, color: C.paper}}>{p.title}</div>
      {Array.from({length: p.rows}, (_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: 40,
            top: 100 + i * (420 / Math.max(p.rows, 9)),
            width: 180 + ((i * 97) % 190),
            height: p.rows > 12 ? 9 : 24,
            borderRadius: 8,
            background: i % 3 === 1 ? hexA(RED, 0.75) : hexA(CONCEPT.csharp.main, 0.75),
          }}
        />
      ))}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 30, fontSize: 56, fontWeight: 800, color: p.color}}>{p.verdict}</div>
    </div>
  );
};

export const SmallprDay01: React.FC = () => {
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

  const run = c('runW') + 24;
  const starts = [c('fileW'), c('taskW') - 4, c('sizeW') - 4, c('refW') - 10, c('fmtW') - 4, c('splitW') - 4];
  const rules: EdLine[] = RULES.map((t, i) => ({tokens: md(t), typeAt: starts[i], speed: 0.6}));
  const highlights: EdHighlight[] = [
    {at: c('sizeW') + 20, until: c('refW') - 10, spans: [{row: 2, from: 8, to: 11}], tone: 'api'},
    {at: c('splitW') + 28, until: c('checkW'), spans: [{row: 5, from: 11, to: 35}], tone: 'csharp'},
  ];

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'fileW', pose: {point: [500, 420]}},
      {at: 'sizeW', pose: {point: [500, 520]}},
      {at: 'splitW', pose: {point: [500, 680]}},
      {at: 'runW', pose: {point: [500, 850]}},
      {at: 'readW', pose: 'openToViewer'},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.3},
      {at: 'twoW', v: 0.9},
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
          rect={{x: 40, y: 300, w: 1000, h: 660}}
          enter={code.from}
          exit={code.to - 8}
          filename={FILE}
          lang="MD"
          command={COMMAND}
          lines={rules}
          fontSize={33}
          lineHeight={56}
          rows={6}
          termHeight={200}
          outputSize={31}
          highlights={highlights}
          runs={[{at: run, output: OUTPUT}]}
        />
        <ExampleNote y={778} at={run + 14} exit={code.to - 8} />
        <div style={{opacity: 1 - ramp(frame, c('checkW') - 8, 8)}}>
          <Tag x={540} y={1050} at={c('fileW')} text="in your repo root" color={CONCEPT.csharp.main} size={42} />
        </div>
        <div style={{opacity: 1 - ramp(frame, code.to - 8, 8)}}>
          <Tag x={540} y={1050} at={c('twoW')} text="small enough to review" color={CONCEPT.csharp.main} size={46} />
        </div>
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <DiffCard x={60} at={c('tkW') - 4} exit={recap.to - 8} rows={5} color={CONCEPT.csharp.main} title="Small diff" verdict="Read ✓" />
        <DiffCard x={570} at={c('bigW') - 4} exit={recap.to - 8} rows={26} color={RED} title="Giant diff" verdict="Skimmed" />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-40px) scale(0.82)', transformOrigin: '50% 0'}}>
          <EndCard day={1} nextDay={2} nextTitle="Small Commits" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={530} at={c('qW')} text="Files or lines?" color={CONCEPT.csharp.main} size={68} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[code.from - 4, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['twoW', 'tkW', 'bigW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {editorKeyFrames(rules)
        .filter((_, i) => i % 3 === 0)
        .map((f) => (
          <Sfx key={`k${f}`} at={f} name="key1" volume={0.18} />
        ))}
      <Sfx at={run} name="key1" volume={0.35} />
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
