/** Overnight Agents Day 2 storyboard: "Get JSON Results from a Headless Run" (timed from cues in script.json). */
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
import {CueRef, getScene, pop, ramp, resolveCue, useTimeline, windowed} from '../../engine/timeline';
import {C, CONCEPT, FONT, hexA} from '../../theme';

const useCues = () => {
  const tl = useTimeline();
  return {c: (r: CueRef) => resolveCue(tl, r), scene: (id: string) => getScene(tl, id)};
};

/** agent.sh, exactly as a viewer should copy it. Lines 1-4 are Day 1's script. */
const SCRIPT = [
  '#!/bin/bash',
  'claude -p "Run the tests and fix failures" \\',
  '  --permission-mode acceptEdits \\',
  '  --allowedTools "Bash(npm test)" \\',
  '  --output-format json > run.json',
  "jq '{is_error, result}' run.json",
];

const sh = (line: string): Tok[] => {
  if (line.startsWith('#!')) return [{t: line, c: SYN2.comment}];
  return line
    .split(/("[^"]*"|'[^']*'|--?[a-z][\w-]*|claude|jq)/)
    .filter(Boolean)
    .map((t) => ({
      t,
      c: /^["']/.test(t) ? SYN2.string : t.startsWith('-') ? SYN2.keyword : t === 'claude' || t === 'jq' ? SYN2.method : SYN2.plain,
    }));
};

/** What jq prints; the wording of "result" differs from run to run. */
const OUTPUT = '{\n  "is_error": false,\n  "result": "All tests pass now."\n}';

const EDITOR = {
  filename: 'agent.sh',
  lang: 'SH',
  command: 'bash agent.sh',
  fontSize: 33,
  rows: 6,
  lineHeight: 66,
  commandSize: 32,
  outputSize: 38,
  termHeight: 300,
};

/** Frame-0 payoff: hook, the whole script and the JSON it prints. */
const Payoff: React.FC<{exit: number}> = ({exit}) => {
  const frame = useCurrentFrame();
  const out = 1 - ramp(frame, exit, 8);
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
          fontSize: 90,
          whiteSpace: 'nowrap',
          color: C.paper,
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
          opacity: out,
        }}
      >
        Did it fail? <span style={{color: CONCEPT.csharp.main}}>Ask JSON.</span>
      </div>
      <Editor {...EDITOR} rect={{x: 20, y: 320, w: 1040, h: 810}} enter={-60} exit={exit} lines={SCRIPT.map((t) => ({tokens: sh(t)}))} runs={[{at: -40, output: OUTPUT}]} />
      <div
        style={{
          position: 'absolute',
          left: 470,
          top: 1370,
          width: 580,
          padding: '34px 0 40px',
          boxSizing: 'border-box',
          borderRadius: 30,
          background: `linear-gradient(${hexA(CONCEPT.csharp.main, 0.18)}, ${hexA(CONCEPT.csharp.main, 0.18)}), ${C.inkRaised}`,
          border: `3px solid ${CONCEPT.csharp.main}`,
          textAlign: 'center',
          fontFamily: FONT.display,
          whiteSpace: 'nowrap',
          opacity: out,
        }}
      >
        <div style={{fontSize: 48, fontWeight: 600, color: C.paper}}>your script reads</div>
        <div style={{fontSize: 68, fontWeight: 800, color: CONCEPT.csharp.main}}>✓ run.json</div>
      </div>
    </>
  );
};

/** Box around part of a terminal output line (the Editor only highlights code). */
const TermMark: React.FC<{row: number; chars: number; at: number; until: number}> = ({row, chars, at, until}) => {
  const frame = useCurrentFrame();
  const op = windowed(frame, at, until, 5, 6);
  if (op <= 0) return null;
  const cw = EDITOR.outputSize * 0.6;
  const lh = EDITOR.outputSize * 1.12;
  // Editor rect (y 240, h 840): terminal top + output offset, 1.5px border.
  const top = 240 + 840 - EDITOR.termHeight + 108;
  return (
    <div
      style={{
        position: 'absolute',
        left: 20 + 34 + 2 * cw - 8,
        top: top + row * lh - 1,
        width: chars * cw + 16,
        height: lh + 2,
        boxSizing: 'border-box',
        borderRadius: 12,
        border: `3px solid ${CONCEPT.dotnet.main}`,
        background: hexA(CONCEPT.dotnet.main, 0.16),
        boxShadow: `0 0 24px ${hexA(CONCEPT.dotnet.main, 0.45)}`,
        opacity: op,
      }}
    />
  );
};

/** Takeaway: text for people, JSON for scripts. */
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
      <div style={{fontSize: 76, fontWeight: 800, color: p.color}}>{p.who}</div>
      <div style={{fontSize: 60, fontWeight: 700, color: C.paper}}>{p.does}</div>
    </div>
  );
};

export const OvernightDay02: React.FC = () => {
  const {c, scene} = useCues();
  const code = scene('code');
  const recap = scene('recap');
  const outro = scene('outro');

  const shots: ShotKey[] = [
    {at: 0, shot: 'code'},
    {at: recap.from - 6, shot: 'teach', dur: 26},
    {at: outro.from - 6, shot: 'outro', dur: 28},
  ];

  const run = c('runW') - 4;
  // Day 1's lines are already there; only the two new ones are typed.
  const typing: (number | undefined)[] = [undefined, undefined, undefined, undefined, c('flagW') - 4, c('jqW') - 4];
  const lines: EdLine[] = SCRIPT.map((t, i) => ({tokens: sh(t), typeAt: typing[i], speed: i === 4 ? 2.4 : 1.6}));
  const highlights: EdHighlight[] = [
    {at: c('fileW') + 4, until: c('flagW') - 6, spans: [{row: 0, rowEnd: 3, from: 0, to: 44}], tone: 'api'},
    {at: c('saveW') + 20, until: c('jqW') - 6, spans: [{row: 4, from: 25, to: 33}], tone: 'csharp'},
    {at: c('jqW') + 56, until: run, spans: [{row: 5, from: 3, to: 23}], tone: 'dotnet'},
  ];

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'fileW', pose: {point: [400, 420]}},
      {at: 'flagW', pose: {point: [420, 620]}},
      {at: 'jqW', pose: {point: [420, 690]}},
      {at: 'runW', pose: {point: [850, 280]}},
      {at: 'errW', pose: {point: [420, 930]}},
      {at: 'resW', pose: {point: [500, 975]}},
      {at: 'costW', pose: 'explain'},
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
      {at: 'hookW', v: 0.7, hold: 30},
      {at: 'line:q', v: 0.5, hold: 30},
    ],
  };

  const tag = {x: 750, y: 1440, size: 50};

  return (
    <ShotProvider keys={shots}>
      <Studio direction={direction} />

      <Within from={0} to={code.from + 8}>
        <Payoff exit={code.from - 6} />
      </Within>

      <Within from={code.from} to={code.to + 6}>
        <Editor {...EDITOR} rect={{x: 20, y: 240, w: 1040, h: 840}} enter={code.from} exit={code.to - 8} lines={lines} highlights={highlights} runs={[{at: run, output: OUTPUT}]} />
        <TermMark row={1} chars={17} at={c('errW')} until={c('resW') - 4} />
        <TermMark row={2} chars={31} at={c('resW')} until={c('costW') - 4} />
        <Tag {...tag} at={c('fileW')} exit={c('flagW') - 4} text="Day 1's script" color={CONCEPT.api.main} />
        <Tag {...tag} at={c('flagW')} exit={c('jqW') - 4} text="one new flag" color={CONCEPT.api.main} />
        <Tag {...tag} at={c('jqW')} exit={run - 4} text="jq reads JSON" color={CONCEPT.dotnet.main} />
        <Tag {...tag} at={run} exit={c('errW') - 4} text="example run" color={CONCEPT.csharp.main} />
        <Tag {...tag} at={c('errW')} exit={c('resW') - 4} text="true = error" color={CONCEPT.dotnet.main} />
        <Tag {...tag} at={c('resW')} exit={c('costW') - 4} text="final answer" color={CONCEPT.dotnet.main} />
        <Tag x={750} y={1390} size={42} at={c('costW')} exit={code.to - 8} text="total_cost_usd" color={CONCEPT.csharp.main} />
        <Tag x={750} y={1510} size={42} at={c('costW') + 10} exit={code.to - 8} text="session_id" color={CONCEPT.csharp.main} />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Card y={420} at={c('tkW') - 4} exit={recap.to - 8} who="Text" does="for people" color={CONCEPT.api.main} />
        <Card y={690} at={c('jsonW') - 4} exit={recap.to - 8} who="JSON" does="for scripts ✓" color={CONCEPT.csharp.main} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-40px) scale(0.82)', transformOrigin: '50% 0'}}>
          <EndCard day={2} nextDay={3} nextTitle="Finish Pings" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={530} at={c('qW')} exit={c('end') - 4} text="cost or answer?" color={CONCEPT.csharp.main} size={62} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[code.from - 4, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['errW', 'resW', 'tkW', 'jsonW', 'plug'].map((key) => (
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
