/** Overnight Agents Day 1 storyboard: "Run Your Agent Headless from a Script" (timed from cues in script.json). */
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

/** agent.sh, exactly as a viewer should copy it. */
const SCRIPT = [
  '#!/bin/bash',
  'claude -p "Run the tests and fix failures" \\',
  '  --permission-mode acceptEdits \\',
  '  --allowedTools "Bash(npm test)" \\',
  '  > report.txt',
];

const sh = (line: string): Tok[] => {
  if (line.startsWith('#!')) return [{t: line, c: SYN2.comment}];
  return line
    .split(/("[^"]*"|--?[\w-]+|claude)/)
    .filter(Boolean)
    .map((t) => ({
      t,
      c: t.startsWith('"') ? SYN2.string : t.startsWith('-') ? SYN2.keyword : t === 'claude' ? SYN2.method : SYN2.plain,
    }));
};

/** Example of a final answer; the real wording differs from run to run. */
const OUTPUT = 'Fixed 1 failing test.\nAll tests pass now.';

const EDITOR = {
  filename: 'agent.sh',
  lang: 'SH',
  command: 'bash agent.sh; cat report.txt',
  fontSize: 33,
  rows: 6,
  lineHeight: 66,
  commandSize: 32,
  outputSize: 40,
  termHeight: 260,
};

/** Frame-0 payoff: hook, the whole script and its report. */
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
        No chat. <span style={{color: CONCEPT.csharp.main}}>Just run it.</span>
      </div>
      <Editor {...EDITOR} rect={{x: 20, y: 325, w: 1040, h: 785}} enter={-60} exit={exit} lines={SCRIPT.map((t) => ({tokens: sh(t)}))} runs={[{at: -40, output: OUTPUT}]} />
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
        <div style={{fontSize: 48, fontWeight: 600, color: C.paper}}>while you're away</div>
        <div style={{fontSize: 68, fontWeight: 800, color: CONCEPT.csharp.main}}>✓ report.txt</div>
      </div>
    </>
  );
};

/** Takeaway: task in, report out. */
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

export const OvernightDay01: React.FC = () => {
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
  // [typeAt, frames per character] per line.
  const typing: [number, number][] = [
    [c('fileW') - 6, 1.2],
    [c('pW') - 6, 1.1],
    [c('editW') - 10, 0.8],
    [c('testW') - 10, 0.8],
    [c('outW') - 2, 1.2],
  ];
  const lines: EdLine[] = SCRIPT.map((t, i) => ({tokens: sh(t), typeAt: typing[i][0], speed: typing[i][1]}));
  const highlights: EdHighlight[] = [
    {at: c('exitW') - 20, until: c('editW') - 12, spans: [{row: 1, from: 7, to: 9}], tone: 'api'},
    {at: c('editW') + 26, until: c('testW') - 12, spans: [{row: 2, from: 2, to: 31}], tone: 'dotnet'},
    {at: c('testW') + 26, until: c('outW') - 4, spans: [{row: 3, from: 2, to: 33}], tone: 'dotnet'},
    {at: c('outW') + 20, until: run, spans: [{row: 4, from: 2, to: 14}], tone: 'csharp'},
  ];

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'fileW', pose: {point: [400, 260]}},
      {at: 'pW', pose: {point: [420, 450]}},
      {at: 'editW', pose: {point: [460, 520]}},
      {at: 'testW', pose: {point: [460, 590]}},
      {at: 'outW', pose: {point: [360, 650]}},
      {at: 'runW', pose: {point: [500, 950]}},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.4},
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
        <Payoff exit={code.from - 6} />
      </Within>

      <Within from={code.from} to={code.to + 6}>
        <Editor
          {...EDITOR}
          rect={{x: 20, y: 240, w: 1040, h: 840}}
          enter={code.from}
          exit={code.to - 8}
          lines={lines}
          highlights={highlights}
          runs={[{at: run, output: OUTPUT, lineAt: [c('readW'), c('readW') + 8]}]}
        />
        <Tag x={750} y={1440} at={c('fileW')} exit={c('pW') - 4} text="one small file" color={CONCEPT.csharp.main} size={50} />
        <Tag x={750} y={1440} at={c('pW')} exit={c('editW') - 4} text="-p = headless" color={CONCEPT.api.main} size={50} />
        <Tag x={750} y={1440} at={c('editW')} exit={c('testW') - 4} text="can edit files" color={CONCEPT.dotnet.main} size={50} />
        <Tag x={750} y={1440} at={c('testW')} exit={c('outW') - 4} text="can run tests" color={CONCEPT.dotnet.main} size={50} />
        <Tag x={750} y={1440} at={c('outW')} exit={run - 4} text="saved to a file" color={CONCEPT.csharp.main} size={50} />
        <Tag x={750} y={1440} at={run} exit={c('readW') - 4} text="walk away ☕" color={CONCEPT.csharp.main} size={50} />
        <Tag x={750} y={1440} at={c('readW')} exit={code.to - 8} text="example report" color={CONCEPT.csharp.main} size={50} />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Card y={420} at={c('tkW') - 4} exit={recap.to - 8} who="No chat" does="one command" color={CONCEPT.api.main} />
        <Card y={690} at={c('justW') - 4} exit={recap.to - 8} who="Task in" does="report out ✓" color={CONCEPT.csharp.main} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-40px) scale(0.82)', transformOrigin: '50% 0'}}>
          <EndCard day={1} nextDay={2} nextTitle="JSON Results" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={530} at={c('qW')} exit={c('end') - 4} text="tests or docs?" color={CONCEPT.csharp.main} size={62} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[code.from - 4, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['readW', 'tkW', 'justW', 'plug'].map((key) => (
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
