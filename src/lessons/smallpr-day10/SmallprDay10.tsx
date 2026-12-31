/** Reviewable AI PRs Day 10 storyboard: "Auto-Merge Only Low-Risk PRs" (timed from cues in script.json). */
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

/** .github/workflows/auto-merge.yml, exactly as a viewer should copy it. */
const YAML = [
  'name: Auto-merge',
  'on: pull_request',
  'permissions: {contents: write, pull-requests: write}',
  'jobs:',
  '  low-risk:',
  '    runs-on: ubuntu-latest',
  '    env:',
  '      GH_TOKEN: ${{ github.token }}',
  '      PR: ${{ github.event.pull_request.html_url }}',
  '    steps:',
  '      - uses: actions/checkout@v7',
  '        with: {fetch-depth: 0}',
  '      - run: |',
  '          files=$(git diff --name-only --no-renames \\',
  '            "origin/$GITHUB_BASE_REF...HEAD")',
  '          if grep -qv \'^docs/\' <<< "$files"; then',
  '            gh pr merge --disable-auto "$PR" || true',
  '          else',
  '            gh pr merge --auto --squash "$PR"',
  '          fi',
];

const yml = (line: string): Tok[] => {
  const key = line.match(/^(\s*(?:- )?)([\w-]+:)(.*)$/);
  if (key) return [{t: key[1], c: SYN2.punct}, {t: key[2], c: SYN2.keyword}, {t: key[3], c: SYN2.string}];
  return [{t: line, c: SYN2.plain}];
};

/** Summary of what happens to two example PRs (not literal gh output). */
const OUTPUT = 'docs/setup.md  -> merges when green\nsrc/Login.cs   -> waits for you';

const EDITOR = {
  filename: '.github/workflows/auto-merge.yml',
  lang: 'YML',
  command: 'two PRs from your agent (simplified)',
  fontSize: 26.5,
  rows: 20,
  lineHeight: 31,
  commandSize: 26,
  outputSize: 28,
  termHeight: 186,
};

/** The two outcomes, as big cards next to the webcam card. */
const Outcome: React.FC<{at: number; waitAt: number; exit: number}> = ({at, waitAt, exit}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < at) return null;
  const a = pop(frame, at, fps, 12, 150);
  const row = (title: string, sub: string, color: string, op: number) => (
    <div
      style={{
        padding: '22px 20px',
        borderRadius: 28,
        background: `linear-gradient(${hexA(color, 0.18)}, ${hexA(color, 0.18)}), ${C.inkRaised}`,
        border: `3px solid ${color}`,
        opacity: op,
      }}
    >
      <div style={{fontSize: 40, fontWeight: 600, color: C.paper}}>{title}</div>
      <div style={{fontSize: 56, fontWeight: 800, color}}>{sub}</div>
    </div>
  );
  return (
    <div
      style={{
        position: 'absolute',
        left: 470,
        top: 1320,
        width: 580,
        display: 'flex',
        flexDirection: 'column',
        gap: 22,
        fontFamily: FONT.display,
        textAlign: 'center',
        whiteSpace: 'nowrap',
        transform: `scale(${0.8 + 0.2 * a})`,
        opacity: Math.min(1, a * 1.5) * (1 - ramp(frame, exit, 8)),
      }}
    >
      {row('docs/ only', '✓ auto-merge', CONCEPT.csharp.main, 1)}
      {row('touches src/', 'you merge it', RED, ramp(frame, waitAt, 8))}
    </div>
  );
};

/** Frame-0 payoff: hook, the whole workflow and both outcomes. */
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
          fontSize: 88,
          whiteSpace: 'nowrap',
          color: C.paper,
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
          opacity: 1 - ramp(frame, exit, 10),
        }}
      >
        Auto-merge <span style={{color: CONCEPT.csharp.main}}>safe PRs</span>
      </div>
      <Editor {...EDITOR} rect={{x: 20, y: 310, w: 1040, h: 814}} enter={-60} exit={exit} lines={YAML.map((t) => ({tokens: yml(t)}))} />
      <Outcome at={-30} waitAt={-30} exit={exit} />
    </>
  );
};

/** Simplified view of the repository settings the workflow relies on. */
const Settings: React.FC<{enter: number; allow: number; req: number; exit: number}> = ({enter, allow, req, exit}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < enter) return null;
  const a = pop(frame, enter, fps, 16, 140);
  const box = (at: number, label: string) => {
    const on = ramp(frame, at, 8);
    return (
      <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 24}}>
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
        <div style={{fontSize: 46, fontWeight: 700}}>{label}</div>
      </div>
    );
  };
  return (
    <div
      style={{
        position: 'absolute',
        left: 40,
        width: 1000,
        top: 280,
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
      <div style={{fontSize: 34, color: C.muted}}>Settings → General (simplified)</div>
      {box(allow, 'Allow auto-merge')}
      <div style={{fontSize: 34, color: C.muted, marginTop: 48}}>Settings → Rules → Rulesets (simplified)</div>
      {box(req, 'Require status checks to pass')}
      <div style={{marginTop: 28, marginLeft: 82, display: 'flex', gap: 24, opacity: ramp(frame, req + 6, 8)}}>
        {['low-risk', 'tests'].map((t) => (
          <div key={t} style={{fontFamily: FONT.mono, fontSize: 44, fontWeight: 700, padding: '12px 34px', borderRadius: 18, border: `3px solid ${CONCEPT.dotnet.main}`, background: hexA(CONCEPT.dotnet.main, 0.2)}}>
            {t}
          </div>
        ))}
      </div>
    </div>
  );
};

/** Takeaway: automation takes the low-risk PRs, people take the rest. */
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

export const SmallprDay10: React.FC = () => {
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
  const run = c('runW') - 6;
  // [typeAt, frames per character] per line; 'chain' continues after the previous line.
  const typing: [number | 'chain', number][] = [
    [c('fileW') - 12, 0.03], ['chain', 0.03], ['chain', 0.03], ['chain', 0.03], ['chain', 0.03], ['chain', 0.03],
    ['chain', 0.03], ['chain', 0.03], ['chain', 0.03], ['chain', 0.03], ['chain', 0.03], ['chain', 0.03],
    [c('listW') - 8, 0.3], ['chain', 0.3], ['chain', 0.3],
    [c('riskW') - 6, 0.35], [c('offW') - 6, 0.35],
    [c('safeW') - 4, 0.5], [c('onW') - 6, 0.4], ['chain', 0.5],
  ];
  const lines: EdLine[] = YAML.map((t, i) => ({tokens: yml(t), typeAt: typing[i][0], speed: typing[i][1]}));
  const highlights: EdHighlight[] = [
    {at: c('listW') + 20, until: c('riskW') - 4, spans: [{row: 13, from: 18, to: 41}], tone: 'csharp'},
    {at: c('riskW') + 14, until: c('offW') - 2, spans: [{row: 15, from: 13, to: 30}], tone: 'api'},
    {at: c('offW') + 10, until: c('safeW') - 4, spans: [{row: 16, from: 24, to: 38}], tone: 'api'},
    {at: c('onW') + 12, until: run, spans: [{row: 18, from: 24, to: 30}], tone: 'csharp'},
  ];

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'fileW', pose: {point: [400, 260]}},
      {at: 'listW', pose: {point: [500, 760]}},
      {at: 'riskW', pose: {point: [440, 830]}},
      {at: 'safeW', pose: {point: [460, 910]}},
      {at: 'runW', pose: {point: [500, 1060]}},
      {at: 'ruleW', pose: {point: [500, 500]}},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.3},
      {at: 'runW', v: 0.8},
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
          rect={{x: 20, y: 215, w: 1040, h: 915}}
          enter={code.from}
          exit={rule - 6}
          lines={lines}
          highlights={highlights}
          runs={[{at: run, output: OUTPUT, lineAt: [run + 16, c('waitW')]}]}
        />
        <div style={{opacity: 1 - ramp(frame, rule - 8, 8)}}>
          <Tag x={750} y={1400} at={c('fileW')} exit={c('listW') - 4} text="runs on every PR" color={CONCEPT.csharp.main} size={46} />
          <Tag x={750} y={1400} at={c('listW')} exit={c('riskW') - 4} text="changed file names" color={CONCEPT.csharp.main} size={46} />
          <Tag x={750} y={1400} at={c('riskW')} exit={c('offW') - 4} text="not in docs/ ?" color={CONCEPT.api.main} size={46} />
          <Tag x={750} y={1400} at={c('offW')} exit={c('safeW') - 4} text="auto-merge OFF" color={CONCEPT.api.main} size={46} />
          <Tag x={750} y={1400} at={c('safeW')} exit={run - 4} text="auto-merge ON" color={CONCEPT.csharp.main} size={46} />
        </div>
        <Outcome at={run + 14} waitAt={c('waitW')} exit={rule - 8} />
      </Within>

      <Within from={rule} to={code.to + 6}>
        <Settings enter={rule} allow={c('allowW')} req={c('reqW')} exit={code.to - 8} />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Card y={420} at={c('tkW') - 4} exit={recap.to - 8} who="Boring" does="auto-merge ✓" color={CONCEPT.csharp.main} />
        <Card y={690} at={c('humanW') - 4} exit={recap.to - 8} who="Risky" does="you review" color={CONCEPT.api.main} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-40px) scale(0.82)', transformOrigin: '50% 0'}}>
          <EndCard day={10} nextDay={1} nextTitle="Overnight Agents" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={530} at={c('qW')} exit={c('end') - 4} text="docs or deps?" color={CONCEPT.csharp.main} size={62} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[code.from - 4, rule - 4, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['waitW', 'tkW', 'humanW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {editorKeyFrames(lines)
        .filter((_, i) => i % 3 === 0)
        .map((f) => (
          <Sfx key={`k${f}`} at={f} name="key1" volume={0.18} />
        ))}
      <Sfx at={run} name="key1" volume={0.35} />
      <Sfx at={c('allowW')} name="key1" volume={0.35} />
      <Sfx at={c('reqW')} name="key1" volume={0.35} />
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
