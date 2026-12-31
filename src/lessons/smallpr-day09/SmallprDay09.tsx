/** Reviewable AI PRs Day 9 storyboard: "Flag AI PRs That Weaken Tests" (timed from cues in script.json). */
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

/** .github/workflows/test-guard.yml, exactly as a viewer should copy it. */
const YAML = [
  'name: Test guard',
  'on: pull_request',
  'jobs:',
  '  tests:',
  '    runs-on: ubuntu-latest',
  '    steps:',
  '      - uses: actions/checkout@v7',
  '        with:',
  '          fetch-depth: 0',
  '      - run: |',
  '          git diff -U0 "origin/$GITHUB_BASE_REF...HEAD" \\',
  "            -- '*Tests.cs' > t.diff",
  "          ! grep -E '^-.*Assert\\.|^\\+.*Skip *=' t.diff",
];

const yml = (line: string): Tok[] => {
  const key = line.match(/^(\s*(?:- )?)([\w-]+:)(.*)$/);
  if (key) return [{t: key[1], c: SYN2.punct}, {t: key[2], c: SYN2.keyword}, {t: key[3], c: SYN2.string}];
  return [{t: line, c: SYN2.plain}];
};

/** What the job log shows for a PR that skipped a test and deleted its assert. */
const OUTPUT = '+    [Fact(Skip = "flaky")]\n-        Assert.Equal(90, cart.Total());\nError: Process completed with exit code 1.';

const EDITOR = {
  filename: '.github/workflows/test-guard.yml',
  lang: 'YML',
  command: 'job "tests" log on the AI\'s PR',
  fontSize: 26.5,
  rows: 13,
  commandSize: 27,
  outputSize: 30,
  termHeight: 228,
};

/** The failed check, as a big pill next to the webcam card. */
const Check: React.FC<{at: number; exit: number}> = ({at, exit}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < at) return null;
  const a = pop(frame, at, fps, 12, 150);
  return (
    <div
      style={{
        position: 'absolute',
        left: 480,
        top: 1350,
        width: 560,
        boxSizing: 'border-box',
        padding: '24px 30px',
        borderRadius: 30,
        background: `linear-gradient(${hexA(RED, 0.18)}, ${hexA(RED, 0.18)}), ${C.inkRaised}`,
        border: `3px solid ${RED}`,
        fontFamily: FONT.display,
        textAlign: 'center',
        whiteSpace: 'nowrap',
        transform: `scale(${0.8 + 0.2 * a})`,
        opacity: Math.min(1, a * 1.5) * (1 - ramp(frame, exit, 8)),
      }}
    >
      <div style={{fontSize: 66, fontWeight: 800, color: RED}}>✗ PR flagged</div>
      <div style={{fontSize: 36, fontWeight: 600, color: C.paper}}>test skipped, assert gone</div>
    </div>
  );
};

/** Frame-0 payoff: hook, the whole workflow and the caught lines. */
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
          fontSize: 92,
          whiteSpace: 'nowrap',
          color: C.paper,
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
          opacity: 1 - ramp(frame, exit, 10),
        }}
      >
        Catch <span style={{color: RED}}>gutted tests</span>
      </div>
      <Editor {...EDITOR} rect={{x: 20, y: 305, w: 1040, h: 852}} enter={-60} exit={exit} lines={YAML.map((t) => ({tokens: yml(t)}))} lineHeight={40} runs={[{at: -40, output: OUTPUT}]} />
      <Check at={-30} exit={exit} />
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
          tests
        </div>
      </div>
      <div style={{marginTop: 40, fontSize: 42, fontWeight: 700, color: RED, opacity: ramp(frame, tick + 16, 8)}}>✗ tests fails = merge blocked</div>
    </div>
  );
};

/** Takeaway: the AI may propose a test change, a human decides. */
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
        whiteSpace: 'nowrap',
      }}
    >
      <div style={{fontSize: 60, fontWeight: 800, color: p.color}}>{p.who}</div>
      <div style={{fontSize: 56, fontWeight: 700, color: C.paper}}>{p.does}</div>
    </div>
  );
};

export const SmallprDay09: React.FC = () => {
  const {c, scene} = useCues();
  const frame = useCurrentFrame();
  const code = scene('code');
  const recap = scene('recap');
  const outro = scene('outro');

  const shots: ShotKey[] = [
    {at: 0, shot: 'code'},
    {at: recap.from - 6, shot: 'teach', dur: 26},
    {at: outro.from - 6, shot: 'outro', dur: 28},
  ];

  const rule = c('ruleW') - 4;
  const run = c('runW') - 4;
  // [typeAt, frames per character] per line; 'chain' continues after the previous line.
  const typing: [number | 'chain', number][] = [
    [c('fileW') - 6, 0.35], ['chain', 0.35], ['chain', 0.35], ['chain', 0.35], ['chain', 0.35], ['chain', 0.35],
    [c('fetchW') - 10, 0.5], ['chain', 0.5], ['chain', 0.5],
    [c('diffW') - 10, 0.3], ['chain', 0.35], ['chain', 0.4],
    [c('grepW'), 0.9],
  ];
  const lines: EdLine[] = YAML.map((t, i) => ({tokens: yml(t), typeAt: typing[i][0], speed: typing[i][1]}));
  // Columns in the grep line: "!" at 10, the assert pattern 21-33, the skip pattern 34-46.
  const highlights: EdHighlight[] = [
    {at: c('fetchW') + 18, until: c('diffW') - 4, spans: [{row: 8, from: 10, to: 24}], tone: 'csharp'},
    {at: c('diffW') + 30, until: c('grepW') - 4, spans: [{row: 11, from: 15, to: 26}], tone: 'csharp'},
    {at: c('assertW') + 18, until: c('skipW'), spans: [{row: 12, from: 21, to: 33}], tone: 'api'},
    {at: c('skipW') + 8, until: c('failW') - 2, spans: [{row: 12, from: 34, to: 46}], tone: 'api'},
    {at: c('failW'), until: run, spans: [{row: 12, from: 10, to: 11}], tone: 'csharp'},
  ];

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'fileW', pose: {point: [400, 260]}},
      {at: 'fetchW', pose: {point: [360, 680]}},
      {at: 'diffW', pose: {point: [460, 800]}},
      {at: 'grepW', pose: {point: [600, 860]}},
      {at: 'runW', pose: {point: [500, 990]}},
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
          rect={{x: 20, y: 220, w: 1040, h: 904}}
          enter={code.from}
          exit={rule - 6}
          lines={lines}
          lineHeight={44}
          highlights={highlights}
          runs={[{at: run, output: OUTPUT, lineAt: [c('redW'), c('redW') + 6, c('redW') + 12]}]}
        />
        <div style={{opacity: 1 - ramp(frame, rule - 8, 8)}}>
          <Tag x={750} y={1400} at={c('fileW')} exit={c('fetchW') - 4} text="runs on every PR" color={CONCEPT.csharp.main} size={46} />
          <Tag x={750} y={1400} at={c('fetchW')} exit={c('diffW') - 4} text="needed to compare" color={CONCEPT.csharp.main} size={46} />
          <Tag x={750} y={1400} at={c('diffW')} exit={c('grepW') - 4} text="files ending Tests.cs" color={CONCEPT.dotnet.main} size={44} />
          <Tag x={750} y={1400} at={c('assertW')} exit={c('skipW') - 4} text="- removed Assert." color={CONCEPT.api.main} size={46} />
          <Tag x={750} y={1400} at={c('skipW')} exit={c('failW') - 4} text="+ added Skip =" color={CONCEPT.api.main} size={46} />
          <Tag x={750} y={1400} at={c('failW')} exit={c('redW') - 4} text="match = job fails" color={CONCEPT.csharp.main} size={46} />
        </div>
        <Check at={c('redW')} exit={rule - 8} />
      </Within>

      <Within from={rule} to={code.to + 6}>
        <Ruleset enter={rule} tick={c('reqW')} exit={code.to - 8} />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Card y={420} at={c('tkW') - 4} exit={recap.to - 8} who="AI" does="edits a test" color={CONCEPT.api.main} />
        <Card y={690} at={c('humanW') - 4} exit={recap.to - 8} who="Human" does="says why ✓" color={CONCEPT.csharp.main} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-40px) scale(0.82)', transformOrigin: '50% 0'}}>
          <EndCard day={9} nextDay={10} nextTitle="Auto-Merge" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={530} at={c('qW')} text="asserts or skips?" color={CONCEPT.csharp.main} size={62} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[code.from - 4, rule - 4, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['redW', 'tkW', 'humanW', 'plug'].map((key) => (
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
