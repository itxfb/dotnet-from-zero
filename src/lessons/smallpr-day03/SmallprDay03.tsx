/** Reviewable AI PRs Day 3 storyboard: "Make AI Fill In Your PR Template" (timed from cues in script.json). */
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

const TEMPLATE = ['<!-- Answer every section -->', '## What changed', '', '## Why', '', '## How to test'];

const RULES = [
  '## Pull requests',
  '- Fill .github/pull_request_template.md',
  '- Base it on: git diff main...HEAD',
  '- Only list tests you actually ran',
  '- Not sure? Write "Unknown"',
  '- Save as pr.md, push, then run:',
  '  gh pr create -F pr.md -t "<title>"',
];

const md = (line: string): Tok[] => {
  if (line.startsWith('<!--')) return [{t: line, c: SYN2.comment}];
  if (line.startsWith('#')) return [{t: line, c: SYN2.type}];
  if (line.startsWith('- ')) return [{t: '- ', c: SYN2.keyword}, {t: line.slice(2), c: SYN2.plain}];
  return [{t: line, c: SYN2.method}];
};

const COMMAND = 'gh pr view --json body --jq .body';
const OUTPUT = '## What changed\nCoupon codes at checkout\n## Why\nNeeded for the spring sale\n## How to test\nnpm test: 12 passed';

/** The PR text is one sample run: say so on screen. */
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

/** Frame-0 payoff: hook, the copyable rule and the filled-in PR body it leads to. */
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
          top: 180,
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
        AI writes your
        <br />
        <span style={{color: CONCEPT.csharp.main}}>PR description</span>
      </div>
      <Editor
        rect={{x: 40, y: 424, w: 1000, h: 724}}
        enter={-60}
        exit={exit}
        filename="AGENTS.md"
        lang="MD"
        command={COMMAND}
        lines={RULES.map((t) => ({tokens: md(t)}))}
        fontSize={32}
        lineHeight={40}
        rows={7}
        termHeight={330}
        outputSize={31}
        runs={[{at: -40, output: OUTPUT}]}
      />
      <ExampleNote y={838} at={-20} exit={exit} />
    </>
  );
};

/** Takeaway: who does what. */
const RoleCard: React.FC<{y: number; at: number; exit: number; who: string; does: string; color: string}> = (p) => {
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
        height: 220,
        boxSizing: 'border-box',
        padding: '0 50px',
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
      <div style={{fontSize: 76, fontWeight: 800, color: p.color}}>{p.who}</div>
      <div style={{fontSize: 56, fontWeight: 700, color: C.paper}}>{p.does}</div>
    </div>
  );
};

export const SmallprDay03: React.FC = () => {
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

  const swap = c('ruleW');
  const run = c('runW') + 14;
  const tplStarts = [c('tplW'), c('whatW') - 4, undefined, c('whyW') - 4, undefined, c('howW') - 4];
  const tpl: EdLine[] = TEMPLATE.map((t, i) => ({tokens: md(t), typeAt: tplStarts[i], speed: 0.6}));
  const starts: (number | 'chain')[] = [swap + 4, c('fillW') - 6, c('diffW'), c('testsW'), 'chain', c('saveW'), c('openW')];
  const rules: EdLine[] = RULES.map((t, i) => ({tokens: md(t), typeAt: starts[i], speed: 0.6}));
  const highlights: EdHighlight[] = [
    {at: c('fillW') + 26, until: c('diffW'), spans: [{row: 1, from: 7, to: 39}], tone: 'csharp'},
    {at: c('diffW') + 24, until: c('testsW'), spans: [{row: 2, from: 14, to: 34}], tone: 'api'},
    {at: c('testsW') + 26, until: c('saveW'), spans: [{row: 3, from: 2, to: 34}], tone: 'api'},
    {at: c('openW') + 28, until: run, spans: [{row: 6, from: 2, to: 23}], tone: 'csharp'},
  ];
  const lineAt = OUTPUT.split('\n').map((_, i) => run + 14 + i * 4);

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'tplW', pose: {point: [500, 420]}},
      {at: 'whyW', pose: {point: [500, 570]}},
      {at: 'ruleW', pose: 'explain'},
      {at: 'fillW', pose: {point: [500, 430]}},
      {at: 'testsW', pose: {point: [500, 510]}},
      {at: 'openW', pose: {point: [500, 630]}},
      {at: 'runW', pose: {point: [500, 820]}},
      {at: 'filledW', pose: 'openToViewer'},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.3},
      {at: 'filledW', v: 0.9},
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

      <Within from={code.from} to={swap + 8}>
        <Editor
          rect={{x: 40, y: 290, w: 1000, h: 600}}
          enter={code.from}
          exit={swap - 6}
          filename=".github/pull_request_template.md"
          lang="MD"
          lines={tpl}
          fontSize={40}
          lineHeight={72}
          rows={6}
        />
        <div style={{opacity: 1 - ramp(frame, swap - 8, 8)}}>
          <Tag x={540} y={990} at={c('howW')} text="your PR template" color={CONCEPT.csharp.main} size={46} />
        </div>
      </Within>

      <Within from={swap} to={code.to + 6}>
        <Editor
          rect={{x: 40, y: 270, w: 1000, h: 724}}
          enter={swap}
          exit={code.to - 8}
          filename="AGENTS.md"
          lang="MD"
          command={COMMAND}
          lines={rules}
          fontSize={32}
          lineHeight={40}
          rows={7}
          termHeight={330}
          outputSize={31}
          highlights={highlights}
          runs={[{at: run, output: OUTPUT, lineAt}]}
        />
        <ExampleNote y={684} at={run + 14} exit={code.to - 8} />
        <div style={{opacity: 1 - ramp(frame, code.to - 8, 8)}}>
          <Tag x={540} y={1056} at={c('filledW')} text="every section filled" color={CONCEPT.csharp.main} size={46} />
        </div>
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <RoleCard y={420} at={c('tkW') - 4} exit={recap.to - 8} who="AI" does="drafts it" color={CONCEPT.api.main} />
        <RoleCard y={690} at={c('youW') - 4} exit={recap.to - 8} who="You" does="verify it ✓" color={CONCEPT.csharp.main} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-40px) scale(0.82)', transformOrigin: '50% 0'}}>
          <EndCard day={3} nextDay={4} nextTitle="Generated Files" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={530} at={c('qW')} text="Why or testing?" color={CONCEPT.csharp.main} size={66} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[code.from - 4, swap - 4, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['filledW', 'tkW', 'youW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {[...editorKeyFrames(tpl), ...editorKeyFrames(rules)]
        .filter((_, i) => i % 3 === 0)
        .map((f) => (
          <Sfx key={`k${f}`} at={f} name="key1" volume={0.18} />
        ))}
      <Sfx at={run} name="key1" volume={0.35} />
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
