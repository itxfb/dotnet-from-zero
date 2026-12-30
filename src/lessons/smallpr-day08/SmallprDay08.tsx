/** Reviewable AI PRs Day 8 storyboard: "Route Risky Files to Human Reviewers" (timed from cues in script.json). */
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

/** .github/CODEOWNERS: the last matching pattern wins. */
const RULES = [
  '# last match wins',
  '/src/auth/      @your-org/security',
  '/db/migrations/ @your-org/db-team',
  '/.github/       @your-org/leads',
];

const owners = (line: string): Tok[] => {
  if (line.startsWith('#')) return [{t: line, c: SYN2.comment}];
  const at = line.indexOf('@');
  return [{t: line.slice(0, at), c: SYN2.string}, {t: line.slice(at), c: SYN2.keyword}];
};

/** Team review requests on a PR that changed an auth file and a migration. */
const OUTPUT = 'your-org/security\nyour-org/db-team';

const EDITOR = {
  filename: '.github/CODEOWNERS',
  lang: 'GIT',
  command: "gh pr view 44 --json reviewRequests -q '.reviewRequests[].slug'",
  fontSize: 40,
  lineHeight: 60,
  rows: 4,
  commandSize: 25,
  outputSize: 40,
  termHeight: 236,
};

const RECT = {x: 20, w: 1040, h: 590};

const FILES = [
  {file: 'src/auth/login.ts', team: 'security', color: CONCEPT.csharp.main},
  {file: 'db/migrations/7.sql', team: 'db-team', color: CONCEPT.dotnet.main},
  {file: 'src/ui/Button.tsx', team: null, color: '#7C83B8'},
];

/** The files changed by PR #44, next to the webcam card; each one gets routed to its owner. */
const PrFiles: React.FC<{born: number; routed: number[]; exit: number}> = ({born, routed, exit}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < born) return null;
  return (
    <>
      {FILES.map((f, i) => {
        const a = pop(frame, born + i * 4, fps, 13, 150);
        const on = frame >= routed[i];
        const s = on ? pop(frame, routed[i], fps, 11, 170) : 0;
        const color = on ? f.color : '#7C83B8';
        return (
          <div
            key={f.file}
            style={{
              position: 'absolute',
              left: 466,
              top: 1300 + i * 142,
              width: 584,
              height: 128,
              boxSizing: 'border-box',
              padding: '0 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 6,
              borderRadius: 26,
              background: `linear-gradient(${hexA(color, 0.16)}, ${hexA(color, 0.16)}), ${C.inkRaised}`,
              border: `3px solid ${color}`,
              color: C.paper,
              whiteSpace: 'nowrap',
              transform: `translateY(${(1 - a) * 40}px) scale(${0.85 + 0.15 * a})`,
              opacity: Math.min(1, a * 1.5) * (1 - ramp(frame, exit, 8)),
            }}
          >
            <div style={{fontFamily: FONT.mono, fontSize: 36, fontWeight: 700}}>{f.file}</div>
            <div style={{fontFamily: FONT.display, fontSize: 36, fontWeight: 800, color: on ? f.color : C.muted, height: 44}}>
              {on ? (
                <div style={{transform: `scale(${s})`, transformOrigin: '0 50%'}}>{f.team ? `→ ${f.team} reviews` : 'no owner listed'}</div>
              ) : (
                'changed in PR #44'
              )}
            </div>
          </div>
        );
      })}
    </>
  );
};

/** Frame-0 payoff: hook, the file, who gets asked and why. */
const Payoff: React.FC<{exit: number}> = ({exit}) => {
  const frame = useCurrentFrame();
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 40,
          width: 1000,
          top: 184,
          textAlign: 'center',
          fontFamily: FONT.display,
          fontWeight: 800,
          fontSize: 88,
          lineHeight: 1.1,
          whiteSpace: 'nowrap',
          color: C.paper,
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
          opacity: 1 - ramp(frame, exit, 10),
        }}
      >
        Risky AI change?
        <br />
        <span style={{color: CONCEPT.csharp.main}}>Auto-ask a human</span>
      </div>
      <Editor {...EDITOR} rect={{...RECT, y: 405}} enter={-60} exit={exit} lines={RULES.map((t) => ({tokens: owners(t)}))} runs={[{at: -40, output: OUTPUT}]} />
      <PrFiles born={-30} routed={[-20, -20, -20]} exit={exit} />
    </>
  );
};

/** The one ruleset setting that turns the request into a merge requirement (simplified view). */
const Setting: React.FC<{at: number; check: number; exit: number}> = ({at, check, exit}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < at) return null;
  const a = pop(frame, at, fps, 13, 150);
  const on = frame >= check ? pop(frame, check, fps, 10, 170) : 0;
  return (
    <div
      style={{
        position: 'absolute',
        left: 40,
        width: 1000,
        top: 950,
        height: 164,
        boxSizing: 'border-box',
        padding: '0 30px',
        display: 'flex',
        alignItems: 'center',
        gap: 26,
        borderRadius: 26,
        background: C.inkRaised,
        border: `3px solid ${CONCEPT.csharp.main}`,
        fontFamily: FONT.display,
        color: C.paper,
        whiteSpace: 'nowrap',
        transform: `scale(${0.85 + 0.15 * a})`,
        opacity: Math.min(1, a * 1.5) * (1 - ramp(frame, exit, 8)),
      }}
    >
      <div style={{width: 64, height: 64, flexShrink: 0, borderRadius: 14, border: `4px solid ${CONCEPT.csharp.main}`, background: on ? CONCEPT.csharp.main : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#063D27', fontSize: 50, fontWeight: 800}}>
        <span style={{transform: `scale(${on})`}}>✓</span>
      </div>
      <div>
        <div style={{fontSize: 30, fontWeight: 600, color: C.muted}}>Ruleset → Require a pull request</div>
        <div style={{fontSize: 46, fontWeight: 800}}>Require review from Code Owners</div>
      </div>
    </div>
  );
};

/** Takeaway: who writes, who approves. */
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

export const SmallprDay08: React.FC = () => {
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

  const run = c('runW') + 10;
  // [typeAt, frames per character] per line.
  const typing: [number, number][] = [
    [c('fileW'), 1],
    [c('authW') - 4, 0.9],
    [c('dbW') - 4, 0.9],
    [c('guardW'), 0.8],
  ];
  const lines: EdLine[] = RULES.map((t, i) => ({tokens: owners(t), typeAt: typing[i][0], speed: typing[i][1]}));
  const row = (r: number) => ({row: r, from: 0, to: RULES[r].length});
  const highlights: EdHighlight[] = [
    {at: c('authW') + 30, until: c('dbW') - 4, spans: [row(1)], tone: 'csharp'},
    {at: c('dbW') + 30, until: c('guardW') - 4, spans: [row(2)], tone: 'csharp'},
    {at: c('guardW') + 28, until: c('mergeW') - 2, spans: [row(3)], tone: 'api'},
    {at: c('bothW'), until: c('ruleW'), spans: [{row: 1, from: 0, to: RULES[1].length, rowEnd: 2}], tone: 'csharp'},
  ];

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'fileW', pose: {point: [300, 420]}},
      {at: 'authW', pose: {point: [500, 480]}},
      {at: 'dbW', pose: {point: [500, 540]}},
      {at: 'guardW', pose: {point: [400, 600]}},
      {at: 'runW', pose: {point: [600, 1360]}},
      {at: 'ruleW', pose: {point: [540, 1030]}},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.3},
      {at: 'bothW', v: 0.8},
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
        <Editor {...EDITOR} rect={{...RECT, y: 320}} enter={code.from} exit={code.to - 8} lines={lines} highlights={highlights} runs={[{at: run, output: OUTPUT, lineAt: [c('bothW'), c('bothW') + 8]}]} />
        <PrFiles born={c('runW') - 4} routed={[c('bothW'), c('bothW') + 8, c('bothW') + 16]} exit={code.to - 8} />
        <div style={{opacity: 1 - ramp(frame, code.to - 8, 8)}}>
          <Tag x={540} y={1030} at={c('fileW')} exit={c('authW') - 4} text="lists who owns which files" color={CONCEPT.csharp.main} size={46} />
          <Tag x={540} y={1030} at={c('authW')} exit={c('dbW') - 4} text="login code → security" color={CONCEPT.csharp.main} size={50} />
          <Tag x={540} y={1030} at={c('dbW')} exit={c('guardW') - 4} text="migrations → database" color={CONCEPT.dotnet.main} size={50} />
          <Tag x={540} y={1030} at={c('guardW')} exit={c('mergeW') - 4} text="guard the rules too" color={CONCEPT.api.main} size={50} />
          <Tag x={540} y={1030} at={c('mergeW')} exit={c('runW') - 4} text="put it on the base branch" color={CONCEPT.api.main} size={46} />
          <Tag x={540} y={1030} at={c('bothW')} exit={c('ruleW') - 4} text="both teams requested ✓" color={CONCEPT.csharp.main} size={50} />
        </div>
        <Setting at={c('ruleW')} check={c('reqW') + 6} exit={code.to - 8} />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Card y={420} at={c('tkW') - 4} exit={recap.to - 8} who="AI" does="writes it" color={CONCEPT.api.main} />
        <Card y={690} at={c('humanW') - 4} exit={recap.to - 8} who="Right human" does="approves ✓" color={CONCEPT.csharp.main} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-40px) scale(0.82)', transformOrigin: '50% 0'}}>
          <EndCard day={8} nextDay={9} nextTitle="Weak Tests" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={530} at={c('qW')} text="auth or migrations?" color={CONCEPT.csharp.main} size={58} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[code.from - 4, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['bothW', 'ruleW', 'tkW', 'humanW', 'plug'].map((key) => (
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
