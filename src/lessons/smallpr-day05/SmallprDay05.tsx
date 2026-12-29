/** Reviewable AI PRs Day 5 storyboard: "Fail Oversized PRs with a GitHub Action" (timed from cues in script.json). */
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

const RED = '#FF6B81';

/** .github/workflows/pr-size.yml, exactly as a viewer should copy it. */
const YAML = [
  'name: PR size',
  'on: pull_request',
  'jobs:',
  '  size:',
  '    runs-on: ubuntu-latest',
  '    steps:',
  '      - env:',
  '          ADD: ${{ github.event.pull_request.additions }}',
  '          DEL: ${{ github.event.pull_request.deletions }}',
  '        run: |',
  '          echo "$((ADD + DEL)) changed lines"',
  '          [ $((ADD + DEL)) -le 200 ]',
];

const yml = (line: string): Tok[] => {
  const key = line.match(/^(\s*(?:- )?)([\w-]+:)(.*)$/);
  if (key) return [{t: key[1], c: SYN2.punct}, {t: key[2], c: SYN2.keyword}, {t: key[3], c: SYN2.string}];
  return [{t: line, c: SYN2.plain}];
};

const OUTPUT = '412 changed lines\nError: Process completed with exit code 1.';

const EDITOR = {
  filename: '.github/workflows/pr-size.yml',
  lang: 'YML',
  command: 'job "size" on a 412-line PR',
  fontSize: 26.5,
  rows: 12,
  commandSize: 27,
  outputSize: 34,
  termHeight: 204,
};

/** A check result, as a big pill. */
const Check: React.FC<{y: number; at: number; exit: number}> = ({y, at, exit}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < at) return null;
  const a = pop(frame, at, fps, 12, 150);
  return (
    <div
      style={{
        position: 'absolute',
        left: 480,
        top: y,
        width: 560,
        boxSizing: 'border-box',
        padding: '24px 30px',
        borderRadius: 30,
        background: `linear-gradient(${hexA(RED, 0.18)}, ${hexA(RED, 0.18)}), ${C.inkRaised}`,
        border: `3px solid ${RED}`,
        fontFamily: FONT.display,
        textAlign: 'center',
        transform: `scale(${0.8 + 0.2 * a})`,
        opacity: Math.min(1, a * 1.5) * (1 - ramp(frame, exit, 8)),
      }}
    >
      <div style={{fontSize: 68, fontWeight: 800, color: RED}}>✗ size failed</div>
      <div style={{fontSize: 36, fontWeight: 600, color: C.paper}}>340 added + 72 deleted</div>
    </div>
  );
};

/** Frame-0 payoff: hook, the whole workflow and the failed run. */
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
          fontSize: 100,
          color: C.paper,
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
          opacity: 1 - ramp(frame, exit, 10),
        }}
      >
        Block <span style={{color: RED}}>giant PRs</span>
      </div>
      <Editor
        {...EDITOR}
        rect={{x: 20, y: 325, w: 1040, h: 800}}
        enter={-60}
        exit={exit}
        lines={YAML.map((t) => ({tokens: yml(t)}))}
        lineHeight={40}
        runs={[{at: -40, output: OUTPUT}]}
      />
      <Check y={1350} at={-30} exit={exit} />
    </>
  );
};

/** Simplified ruleset setting that turns the red check into a merge block. */
const Ruleset: React.FC<{enter: number; tick: number; exit: number}> = ({enter, tick, exit}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < enter) return null;
  const a = pop(frame, enter, fps, 16, 140);
  const on = ramp(frame, tick, 8);
  return (
    <div
      style={{
        position: 'absolute',
        left: 40,
        width: 1000,
        top: 300,
        boxSizing: 'border-box',
        padding: '40px 46px 46px',
        borderRadius: 30,
        background: '#101030',
        border: '2px solid rgba(214,208,255,0.2)',
        fontFamily: FONT.display,
        color: C.paper,
        opacity: Math.min(1, a) * (1 - ramp(frame, exit, 8)),
        transform: `translateY(${(1 - a) * 60}px)`,
      }}
    >
      <div style={{fontSize: 34, color: C.muted}}>Settings → Rules → Rulesets (simplified)</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 36}}>
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 14,
            border: `3px solid ${CONCEPT.csharp.main}`,
            background: hexA(CONCEPT.csharp.main, on),
            color: '#063D27',
            fontSize: 44,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{opacity: on}}>✓</span>
        </div>
        <div style={{fontSize: 46, fontWeight: 700}}>Require status checks to pass</div>
      </div>
      <div style={{marginTop: 32, marginLeft: 82, display: 'flex', opacity: on}}>
        <div style={{fontFamily: FONT.mono, fontSize: 44, fontWeight: 700, padding: '12px 34px', borderRadius: 18, border: `3px solid ${CONCEPT.dotnet.main}`, background: hexA(CONCEPT.dotnet.main, 0.2)}}>
          size
        </div>
      </div>
      <div style={{marginTop: 40, fontSize: 42, fontWeight: 700, color: RED, opacity: ramp(frame, tick + 16, 8)}}>✗ size fails = merge blocked</div>
    </div>
  );
};

/** Takeaway: which PRs pass. */
const RoleCard: React.FC<{y: number; at: number; exit: number; who: string; does: string; color: string}> = (p) => {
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
      <div style={{fontSize: 62, fontWeight: 800, color: p.color}}>{p.who}</div>
      <div style={{fontSize: 56, fontWeight: 700, color: C.paper}}>{p.does}</div>
    </div>
  );
};

export const SmallprDay05: React.FC = () => {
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

  const rule = c('ruleW') - 4;
  const run = c('runW') + 6;
  // [typeAt, frames per character] per line; 'chain' continues after the previous line.
  const typing: [number | 'chain', number][] = [
    [c('fileW') - 6, 0.6], ['chain', 0.6], ['chain', 0.6], ['chain', 0.6], ['chain', 0.6], ['chain', 0.6],
    [c('countW') - 14, 0.5], ['chain', 0.45], ['chain', 0.45],
    [c('sumW') - 8, 0.5], ['chain', 0.5],
    [c('limW') - 4, 1],
  ];
  const lines: EdLine[] = YAML.map((t, i) => ({tokens: yml(t), typeAt: typing[i][0], speed: typing[i][1]}));
  const highlights: EdHighlight[] = [
    {at: c('onW'), until: c('countW'), spans: [{row: 1, from: 0, to: 16}], tone: 'csharp'},
    {at: c('countW') + 46, until: c('sumW'), spans: [{row: 7, from: 10, to: 57, rowEnd: 8}], tone: 'api'},
    {at: c('sumW') + 36, until: c('limW'), spans: [{row: 10, from: 10, to: 45}], tone: 'csharp'},
    {at: c('limW') + 28, until: rule, spans: [{row: 11, from: 10, to: 36}], tone: 'api'},
  ];

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'fileW', pose: {point: [400, 260]}},
      {at: 'onW', pose: {point: [260, 380]}},
      {at: 'countW', pose: {point: [500, 640]}},
      {at: 'sumW', pose: {point: [500, 760]}},
      {at: 'runW', pose: {point: [400, 970]}},
      {at: 'ruleW', pose: {point: [500, 500]}},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.3},
      {at: 'redW', v: 0.8},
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

      <Within from={code.from} to={rule + 8}>
        <Editor
          {...EDITOR}
          rect={{x: 20, y: 220, w: 1040, h: 854}}
          enter={code.from}
          exit={rule - 6}
          lines={lines}
          lineHeight={44}
          highlights={highlights}
          runs={[{at: run, output: OUTPUT, lineAt: [run + 14, run + 22]}]}
        />
        <div style={{opacity: 1 - ramp(frame, rule - 8, 8)}}>
          <Tag x={750} y={1400} at={c('onW')} exit={c('countW') - 4} text="on every PR" color={CONCEPT.csharp.main} size={46} />
          <Tag x={750} y={1400} at={c('countW')} exit={c('sumW') - 4} text="from the PR event" color={CONCEPT.api.main} size={44} />
          <Tag x={750} y={1400} at={c('sumW')} exit={c('limW') - 4} text="added + deleted" color={CONCEPT.csharp.main} size={46} />
          <Tag x={750} y={1400} at={c('failW')} exit={c('redW') - 4} text="over 200 = fail" color={CONCEPT.api.main} size={46} />
        </div>
        <Check y={1350} at={c('redW')} exit={rule - 8} />
      </Within>

      <Within from={rule} to={code.to + 6}>
        <Ruleset enter={rule} tick={c('reqW')} exit={code.to - 8} />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <RoleCard y={420} at={c('tkW') - 4} exit={recap.to - 8} who="200 or less" does="passes ✓" color={CONCEPT.csharp.main} />
        <RoleCard y={690} at={c('bigW') - 4} exit={recap.to - 8} who="Over 200" does="split it ✗" color={RED} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-40px) scale(0.82)', transformOrigin: '50% 0'}}>
          <EndCard day={5} nextDay={6} nextTitle="Stacked PRs" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={530} at={c('qW')} text="200 or 400?" color={CONCEPT.csharp.main} size={66} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[code.from - 4, rule - 4, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['redW', 'tkW', 'bigW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {editorKeyFrames(lines)
        .filter((_, i) => i % 3 === 0)
        .map((f) => (
          <Sfx key={`k${f}`} at={f} name="key1" volume={0.18} />
        ))}
      <Sfx at={run} name="key1" volume={0.35} />
      <Sfx at={c('reqW')} name="key1" volume={0.35} />
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
