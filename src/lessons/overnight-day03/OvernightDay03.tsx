/** Overnight Agents Day 3 storyboard: "Get a Ping When Your Agent Finishes" (timed from cues in script.json). */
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

/** agent.sh, exactly as a viewer should copy it. Lines 1-5 are Day 2's script. Pick your own topic name. */
const SCRIPT = [
  '#!/bin/bash',
  'claude -p "Run the tests and fix failures" \\',
  '  --permission-mode acceptEdits \\',
  '  --allowedTools "Bash(npm test)" \\',
  '  --output-format json > run.json',
  'curl -H "Title: Agent done" \\',
  '  -d "Error: $(jq .is_error run.json)" \\',
  '  https://ntfy.sh/my-agent-k7x2q9',
];

const sh = (line: string): Tok[] => {
  if (line.startsWith('#!')) return [{t: line, c: SYN2.comment}];
  return line
    .split(/(https:\/\/\S+|"[^"]*"|--?[A-Za-z][\w-]*|claude|curl)/)
    .filter(Boolean)
    .map((t) => ({
      t,
      c: /^("|https)/.test(t) ? SYN2.string : t.startsWith('-') ? SYN2.keyword : t === 'claude' || t === 'curl' ? SYN2.method : SYN2.plain,
    }));
};

/** ntfy's reply to curl, shortened with "…" (the real one also has an id, time and topic). */
const OUTPUT = '{"id":"…","event":"message",…\n "title":"Agent done",\n "message":"Error: false"}';

const EDITOR = {
  filename: 'agent.sh',
  lang: 'SH',
  command: 'bash agent.sh',
  fontSize: 33,
  rows: 8,
  lineHeight: 58,
  commandSize: 32,
  outputSize: 33,
  termHeight: 240,
};

/** Card beside the webcam: the phone side of the ping. */
const PhoneCard: React.FC<{head: string; title: string; body: string; color: string; mono?: boolean; opacity?: number; scale?: number; shake?: number}> = (p) => (
  <div
    style={{
      position: 'absolute',
      left: 462,
      top: 1320,
      width: 590,
      height: 300,
      boxSizing: 'border-box',
      padding: '30px 36px',
      borderRadius: 40,
      background: `linear-gradient(${hexA(p.color, 0.18)}, ${hexA(p.color, 0.18)}), ${C.inkRaised}`,
      border: `3px solid ${p.color}`,
      boxShadow: `0 0 36px ${hexA(p.color, 0.35)}`,
      fontFamily: FONT.display,
      whiteSpace: 'nowrap',
      opacity: p.opacity ?? 1,
      transform: `translateX(${p.shake ?? 0}px) scale(${p.scale ?? 1})`,
    }}
  >
    <div style={{fontSize: 34, fontWeight: 600, color: C.muted}}>{p.head}</div>
    <div style={{fontSize: 66, fontWeight: 800, color: C.paper, marginTop: 14}}>{p.title}</div>
    <div style={{fontSize: p.mono ? 46 : 54, fontWeight: 700, color: p.color, marginTop: 12, fontFamily: p.mono ? FONT.mono : FONT.display}}>{p.body}</div>
  </div>
);

/** PhoneCard that pops in at a frame; `buzz` adds a short vibration. */
const PopCard: React.FC<React.ComponentProps<typeof PhoneCard> & {at: number; exit: number; buzz?: boolean}> = ({at, exit, buzz, ...card}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < at) return null;
  const a = pop(frame, at, fps, 12, 140);
  const shake = buzz ? Math.sin((frame - at) * 2.4) * 14 * (1 - ramp(frame, at, 24)) : 0;
  return <PhoneCard {...card} scale={a} shake={shake} opacity={Math.min(1, a * 1.5) * (1 - ramp(frame, exit, 8))} />;
};

const PING = {head: '📱 ntfy · now', title: 'Agent done', body: 'Error: false', color: CONCEPT.csharp.main};

/** Frame-0 payoff: hook, the whole script, ntfy's reply and the notification. */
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
        Agent done? <span style={{color: CONCEPT.csharp.main}}>Ping!</span>
      </div>
      <Editor {...EDITOR} rect={{x: 20, y: 310, w: 1040, h: 825}} enter={-60} exit={exit} lines={SCRIPT.map((t) => ({tokens: sh(t)}))} runs={[{at: -40, output: OUTPUT}]} />
      <PhoneCard {...PING} opacity={out} />
    </>
  );
};

/** Takeaway: stop checking, let it ping you. */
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

export const OvernightDay03: React.FC = () => {
  const {c, scene} = useCues();
  const code = scene('code');
  const recap = scene('recap');
  const outro = scene('outro');

  const shots: ShotKey[] = [
    {at: 0, shot: 'code'},
    {at: recap.from - 6, shot: 'teach', dur: 26},
    {at: outro.from - 6, shot: 'outro', dur: 28},
  ];

  const run = c('runW') + 4;
  // Day 2's lines are already there; only the curl command is typed.
  const typing: (number | undefined)[] = [undefined, undefined, undefined, undefined, undefined, c('curlW') - 4, c('errW') - 16, c('topicW') - 8];
  const lines: EdLine[] = SCRIPT.map((t, i) => ({tokens: sh(t), typeAt: typing[i], speed: i === 7 ? 0.9 : 1.2}));
  const highlights: EdHighlight[] = [
    {at: c('curlW') + 36, until: c('titleW') - 2, spans: [{row: 5, from: 0, to: 4}], tone: 'api'},
    {at: c('titleW'), until: c('errW') - 18, spans: [{row: 5, from: 5, to: 27}], tone: 'api'},
    {at: c('errW') + 32, until: c('topicW') - 10, spans: [{row: 6, from: 13, to: 37}], tone: 'dotnet'},
    {at: c('topicW') + 30, until: run, spans: [{row: 7, from: 18, to: 33}], tone: 'csharp'},
  ];

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'appW', pose: {point: [760, 1420]}},
      {at: 'curlW', pose: {point: [420, 660]}},
      {at: 'errW', pose: {point: [500, 720]}},
      {at: 'topicW', pose: {point: [460, 780]}},
      {at: 'runW', pose: {point: [850, 280]}},
      {at: 'buzzW', pose: {point: [760, 1420]}},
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
      {at: 'buzzW', v: 0.6, hold: 24},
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
        <PopCard at={c('appW')} exit={c('curlW') - 8} head="📱 ntfy app" title="+ Subscribe" body="my-agent-k7x2q9" color={CONCEPT.api.main} mono />
        <Tag {...tag} at={c('curlW')} exit={c('titleW') - 4} text="add to agent.sh" color={CONCEPT.api.main} />
        <Tag {...tag} at={c('titleW')} exit={c('errW') - 4} text="the ping's title" color={CONCEPT.api.main} />
        <Tag {...tag} at={c('errW')} exit={c('topicW') - 4} text="false = no error" color={CONCEPT.dotnet.main} />
        <Tag {...tag} at={c('topicW')} exit={run - 4} text="keep it secret 🤫" color={CONCEPT.csharp.main} />
        <Tag {...tag} at={run} exit={c('buzzW') - 10} text="walk away ☕" color={CONCEPT.csharp.main} />
        <PopCard {...PING} at={c('buzzW') - 6} exit={code.to - 8} buzz />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Card y={420} at={c('tkW') - 4} exit={recap.to - 8} who="Don't" does="keep checking" color={CONCEPT.api.main} />
        <Card y={690} at={c('letW') - 4} exit={recap.to - 8} who="Let it" does="ping you ✓" color={CONCEPT.csharp.main} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-40px) scale(0.82)', transformOrigin: '50% 0'}}>
          <EndCard day={3} nextDay={4} nextTitle="Resume a Run" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={530} at={c('qW')} exit={c('end') - 4} text="phone or laptop?" color={CONCEPT.csharp.main} size={62} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[code.from - 4, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['appW', 'tkW', 'letW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {editorKeyFrames(lines)
        .filter((_, i) => i % 3 === 0)
        .map((f) => (
          <Sfx key={`k${f}`} at={f} name="key1" volume={0.18} />
        ))}
      <Sfx at={run} name="key1" volume={0.35} />
      <Sfx at={c('buzzW') - 6} name="chime" volume={0.35} />
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
