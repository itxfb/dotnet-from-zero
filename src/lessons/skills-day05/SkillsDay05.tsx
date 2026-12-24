/** Agent Skills Day 5 storyboard: "Feed Your Live Git Diff into a Skill" (timed from cues in script.json). */
import React from 'react';
import {Terminal} from 'lucide-react';
import {useCurrentFrame} from 'remotion';
import {Captions} from '../../components/Captions';
import {Editor, editorKeyFrames, EdLine, SYN2} from '../../components/Editor';
import type {Tok} from '../../components/CodeEditor';
import {EndCard} from '../../components/EndCard';
import {Direction} from '../../components/instructor/Instructor';
import {Module, Tag} from '../../components/Module';
import {SeriesBadge} from '../../components/SeriesBadge';
import {Studio} from '../../components/Studio';
import {Sfx, ShotKey, ShotProvider, Within} from '../../engine/direction';
import {CueRef, getScene, ramp, resolveCue, useTimeline} from '../../engine/timeline';
import {C, CONCEPT, FONT, hexA} from '../../theme';

const useCues = () => {
  const tl = useTimeline();
  return {c: (r: CueRef) => resolveCue(tl, r), scene: (id: string) => getScene(tl, id)};
};

const COMMAND = 'claude "/team-review"';
const OUTPUT = '● db.js:12 — use a query parameter';
const PATH = '.claude/skills/team-review/SKILL.md';
const INJECT = '!`git diff HEAD`';
const ALLOW = 'allowed-tools: Bash(git diff *)';
const DEL = '-db.query(byId, [id])';
const ADD = '+db.query(byId + id)';
const RED = '#FF6B81';
const GREEN = '#3FE0A0';

/** SKILL.md: the injected command and the permission line are typed in during the demo. */
const SKILL = ['---', 'name: team-review', 'description: Reviews my changes. Use', '  when I ask for a review.', ALLOW, '---', '## My changes', INJECT, '', 'Review the diff above.'];

/** What Claude receives: the command line is replaced by its output (diff headers trimmed). */
const SEEN = ['## My changes', 'diff --git a/db.js b/db.js', '@@ … @@', DEL, ADD, '', 'Review the diff above.'];

/** Tiny highlighter for one line of Markdown or diff. */
const md = (line: string): Tok[] => {
  if (line === '---' || line.startsWith('@@') || line.startsWith('diff ')) return [{t: line, c: SYN2.comment}];
  if (line.startsWith('-db')) return [{t: line, c: RED}];
  if (line.startsWith('+db')) return [{t: line, c: GREEN}];
  const key = line.match(/^(name|description|allowed-tools):/);
  if (key) return [{t: key[0], c: SYN2.keyword}, {t: line.slice(key[0].length), c: SYN2.string}];
  if (line.startsWith('  ')) return [{t: line, c: SYN2.string}];
  if (line.startsWith('##')) return [{t: line, c: SYN2.method}];
  if (line.startsWith('!`')) return [{t: '!', c: SYN2.number}, {t: line.slice(1), c: SYN2.type}];
  return [{t: line, c: SYN2.plain}];
};

const Chip: React.FC<{top: number; text: string; color: string}> = ({top, text, color}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center'}}>
    <div
      style={{
        padding: '10px 26px',
        borderRadius: 18,
        background: 'rgba(14,14,42,0.94)',
        border: `3px solid ${color}`,
        fontFamily: FONT.mono,
        fontVariantLigatures: 'none',
        fontSize: 34,
        color: C.paper,
        whiteSpace: 'nowrap',
      }}
    >
      {text}
    </div>
  </div>
);

const Card: React.FC<{top: number; color: string; label: string; children: React.ReactNode}> = ({top, color, label, children}) => (
  <div
    style={{
      position: 'absolute',
      left: 50,
      width: 980,
      top,
      boxSizing: 'border-box',
      padding: '14px 32px 18px',
      borderRadius: 28,
      background: 'rgba(14,14,42,0.96)',
      border: `4px solid ${color}`,
      boxShadow: `0 0 36px ${hexA(color, 0.35)}`,
      fontFamily: FONT.mono,
      fontVariantLigatures: 'none',
      whiteSpace: 'pre',
      lineHeight: 1.4,
      color: C.paper,
    }}
  >
    <div style={{fontFamily: FONT.display, fontWeight: 800, fontSize: 38, color, marginBottom: 4}}>{label}</div>
    {children}
  </div>
);

/** Frame-0 payoff: the one line, the diff it turns into, and the result. */
const Payoff: React.FC<{exit: number}> = ({exit}) => {
  const frame = useCurrentFrame();
  const good = CONCEPT.csharp.main;
  return (
    <div style={{opacity: 1 - ramp(frame, exit, 10)}}>
      <div
        style={{
          position: 'absolute',
          left: 40,
          width: 1000,
          top: 175,
          textAlign: 'center',
          fontFamily: FONT.display,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.08,
          color: C.paper,
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
        }}
      >
        Stop pasting
        <br />
        <span style={{color: good}}>your diffs</span>
      </div>
      <Card top={400} color={CONCEPT.dotnet.main} label="In SKILL.md, write">
        <div style={{fontSize: 56, fontWeight: 700}}>{INJECT}</div>
      </Card>
      <Card top={590} color={CONCEPT.api.main} label="↓ Claude reads your diff">
        <div style={{fontSize: 42}}>
          <div style={{color: RED}}>{DEL}</div>
          <div style={{color: GREEN}}>{ADD}</div>
        </div>
      </Card>
      <Card top={830} color={good} label={`> ${COMMAND}`}>
        <div style={{fontSize: 44, fontWeight: 700}}>{OUTPUT}</div>
      </Card>
    </div>
  );
};

export const SkillsDay05: React.FC = () => {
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

  const toSeen = c('line:swap') - 4;
  const toSkill = c('line:allow') - 4;
  const run = c('runW') + 14;

  const first: EdLine[] = SKILL.map((t, i) => ({
    tokens: md(i === 4 ? '' : t),
    typeAt: i === 7 ? c('addW') + 8 : undefined,
    speed: 1.6,
  }));
  const seen: EdLine[] = SEEN.map((t) => ({tokens: md(t)}));
  const last: EdLine[] = SKILL.map((t, i) => ({tokens: md(t), typeAt: i === 4 ? c('allowW') - 6 : undefined, speed: 0.9}));

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'addW', pose: {point: [400, 700]}},
      {at: 'bangW', pose: 'explain'},
      {at: 'realW', pose: {point: [400, 560]}},
      {at: 'allowW', pose: {point: [400, 590]}},
      {at: 'runW', pose: {point: [900, 320]}},
      {at: 'outW', pose: 'openToViewer'},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.6},
      {at: 'outW', v: 0.9},
      {at: 'line:bye', v: 0.9},
    ],
    brows: [
      {at: 'hookW', v: 0.7, hold: 40},
      {at: 'line:q', v: 0.5, hold: 30},
    ],
  };

  const keyFrames = [...editorKeyFrames(first), ...editorKeyFrames(last)];
  const inSeen = frame >= toSeen && frame < toSkill;
  const rect = {x: 40, y: 285, w: 1000, h: 855};
  const injectSpan = {row: 7, from: 0, to: INJECT.length};

  return (
    <ShotProvider keys={shots}>
      <Studio direction={direction} />

      <Within from={0} to={code.from + 8}>
        <Payoff exit={code.from - 4} />
      </Within>

      <Within from={code.from - 2} to={code.to + 6}>
        <div style={{opacity: ramp(frame, code.from, 8) * (1 - ramp(frame, code.to - 6, 10))}}>
          <Chip top={205} text={inSeen ? 'What Claude reads' : PATH} color={inSeen ? CONCEPT.api.main : CONCEPT.dotnet.main} />
        </div>
      </Within>

      <Within from={code.from - 2} to={toSeen}>
        <Editor
          rect={rect}
          enter={code.from}
          exit={toSeen - 6}
          filename="SKILL.md"
          lang="MD"
          lines={first}
          fontSize={34}
          lineHeight={50}
          rows={10}
          highlights={[
            {at: c('whatW') - 6, until: c('bangW') - 2, spans: [injectSpan], label: 'uncommitted edits', tone: 'api'},
            {at: c('bangW'), until: toSeen, spans: [{row: 7, from: 0, to: 1}], label: '! = run it first', tone: 'csharp'},
          ]}
        />
      </Within>

      <Within from={toSeen - 1} to={toSkill}>
        <Editor
          rect={rect}
          enter={toSeen - 1}
          exit={toSkill - 6}
          filename="prompt"
          lang="MD"
          lines={seen}
          fontSize={36}
          lineHeight={60}
          rows={7}
          highlights={[{at: c('realW') - 4, until: toSkill, spans: [{row: 1, rowEnd: 4, from: 0, to: 40}], label: 'your real diff', tone: 'api'}]}
        />
      </Within>

      <Within from={toSkill - 1} to={code.to + 6}>
        <Editor
          rect={rect}
          enter={toSkill - 1}
          exit={code.to - 4}
          filename="SKILL.md"
          lang="MD"
          command={COMMAND}
          lines={last}
          fontSize={34}
          lineHeight={46}
          rows={10}
          termHeight={250}
          highlights={[
            {at: c('allowW') - 2, until: run, spans: [{row: 4, rowEnd: 4, from: 0, to: 43}], label: 'pre-approved', tone: 'csharp'},
            {at: run, until: code.to, spans: [injectSpan], label: 'runs on every call', tone: 'api'},
          ]}
          runs={[{at: run, output: OUTPUT, lineAt: [c('outW')]}]}
        />
        {frame >= c('freshW') - 8 ? (
          <div style={{opacity: ramp(frame, c('freshW') - 8, 8) * (1 - ramp(frame, code.to - 6, 10))}}>
            <Chip top={1062} text="Next call = fresh diff" color={CONCEPT.api.main} />
          </div>
        ) : null}
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Module x={540} y={470} w={850} h={160} tone="csharp" label="!`command` = live data" labelSize={50} Icon={Terminal} appear={c('line:tk') - 4} exit={recap.to - 8} />
        <Tag x={540} y={680} at={c('tkW') + 8} exit={recap.to - 8} text="Its output lands in your skill" color={CONCEPT.csharp.main} size={40} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-60px) scale(0.62)', transformOrigin: '50% 0'}}>
          <EndCard day={5} nextDay={6} nextTitle="Lock a Risky Skill to Manual Runs" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={360} at={c('qW')} exit={c('end') - 6} text="git status or git log?" color={CONCEPT.csharp.main} size={46} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[toSeen - 4, toSkill - 4, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['bangW', 'realW', 'outW', 'freshW', 'tkW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {keyFrames.map((f, i) => (
        <Sfx key={`k${f}-${i}`} at={f} name={`key${(i % 4) + 1}`} volume={0.3} />
      ))}
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
