/** Agent Skills Day 2 storyboard: "Fix a Skill That Never Triggers" (timed from cues in script.json). */
import React from 'react';
import {Target} from 'lucide-react';
import {useCurrentFrame} from 'remotion';
import {Captions} from '../../components/Captions';
import {Editor, editorKeyFrames, EdEdit, EdLine, SYN2} from '../../components/Editor';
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

const BAD = 'description: Git helper.';
const FIX = 'Writes commit messages.';
const WHEN = '  Use when I say "save my work".';

/** .claude/skills/commit-message/SKILL.md, before the fix (row 3 is typed in during the demo). */
const SKILL = [
  '---',
  'name: commit-message',
  BAD,
  WHEN,
  '---',
  '1. Run git diff --staged',
  '2. Summary line under 50 characters',
  '3. Start it with a verb',
  '4. Add one bullet per change',
];
const COMMAND = 'claude "save my work"';
const MISSED = '● Bash(git commit -m "update")\n✗ skill not used';
const LOADED = '● Skill(commit-message)\n  Successfully loaded skill';
const PATH = '.claude/skills/commit-message/SKILL.md';

/** Tiny highlighter for one line of SKILL.md. */
const md = (line: string): Tok[] => {
  if (line === '---') return [{t: line, c: SYN2.comment}];
  const key = line.match(/^(name|description):/);
  if (key) return [{t: key[0], c: SYN2.keyword}, {t: line.slice(key[0].length), c: SYN2.string}];
  if (line.startsWith('  ')) return [{t: line, c: SYN2.string}];
  const num = line.match(/^\d\./);
  if (num) return [{t: num[0], c: SYN2.number}, {t: line.slice(num[0].length), c: SYN2.plain}];
  return [{t: line, c: SYN2.plain}];
};

const Chip: React.FC<{top: number; text: string; color: string; glow?: number}> = ({top, text, color, glow = 0}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center'}}>
    <div
      style={{
        padding: '10px 26px',
        borderRadius: 18,
        background: 'rgba(14,14,42,0.94)',
        border: `3px solid ${hexA(color, 0.5 + 0.5 * glow)}`,
        boxShadow: `0 0 ${36 * glow}px ${hexA(color, 0.6)}`,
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
      left: 60,
      width: 960,
      top,
      boxSizing: 'border-box',
      padding: '16px 34px 20px',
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
    <div style={{fontFamily: FONT.display, fontWeight: 800, fontSize: 40, color, marginBottom: 6}}>{label}</div>
    {children}
  </div>
);

/** Frame-0 payoff: hook text over the before/after description and the result. */
const Payoff: React.FC<{exit: number}> = ({exit}) => {
  const frame = useCurrentFrame();
  const bad = CONCEPT.warm.main;
  const good = CONCEPT.csharp.main;
  return (
    <div style={{opacity: 1 - ramp(frame, exit, 10)}}>
      <div
        style={{
          position: 'absolute',
          left: 40,
          width: 1000,
          top: 180,
          textAlign: 'center',
          fontFamily: FONT.display,
          fontWeight: 800,
          fontSize: 94,
          lineHeight: 1.08,
          color: C.paper,
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
        }}
      >
        Skill never runs?
        <br />
        <span style={{color: good}}>Fix this line.</span>
      </div>
      <Card top={450} color={bad} label="✗ BEFORE: skipped">
        <div style={{fontSize: 36}}>{BAD}</div>
      </Card>
      <Card top={660} color={good} label="✓ AFTER: triggers">
        <div style={{fontSize: 36}}>{`description: ${FIX}\n${WHEN}`}</div>
      </Card>
      <Card top={925} color={good} label={`> ${COMMAND}`}>
        <div style={{fontSize: 46, fontWeight: 700}}>{LOADED.split('\n')[0]}</div>
      </Card>
    </div>
  );
};

export const SkillsDay02: React.FC = () => {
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

  const lines: EdLine[] = SKILL.map((t, i) => ({tokens: md(t), typeAt: i === 3 ? c('whenW') : undefined, speed: 0.7}));
  const edits: EdEdit[] = [{at: c('line:what'), row: 2, from: 'description: '.length, to: BAD.length, text: FIX, color: SYN2.string}];

  const miss = c('askW') + 4;
  const again = c('againW') + 4;

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: code.from, pose: 'explain'},
      {at: 'descW', pose: {point: [500, 450]}},
      {at: 'askW', pose: 'explain'},
      {at: 'skipW', pose: 'shrug'},
      {at: 'whatW', pose: {point: [500, 450]}},
      {at: 'againW', pose: {point: [900, 320]}},
      {at: 'loadW', pose: 'openToViewer'},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.6},
      {at: 'skipW', v: 0.3},
      {at: 'loadW', v: 0.9},
      {at: 'line:bye', v: 0.9},
    ],
    brows: [
      {at: 'hookW', v: 0.7, hold: 40},
      {at: 'line:q', v: 0.5, hold: 30},
    ],
  };

  const keyFrames = editorKeyFrames(lines, edits);
  const checking = frame >= c('checkW') - 4;

  return (
    <ShotProvider keys={shots}>
      <Studio direction={direction} />

      <Within from={0} to={code.from + 8}>
        <Payoff exit={code.from - 4} />
      </Within>

      <Within from={code.from - 2} to={code.to + 6}>
        <div style={{opacity: ramp(frame, code.from, 8) * (1 - ramp(frame, code.to - 6, 10))}}>
          {checking ? (
            <Chip top={205} text='Ask: "What skills are available?"' color={CONCEPT.api.main} glow={ramp(frame, c('listW'), 6)} />
          ) : (
            <Chip top={205} text={PATH} color={CONCEPT.csharp.main} />
          )}
        </div>
        <Editor
          rect={{x: 40, y: 285, w: 1000, h: 855}}
          enter={code.from}
          exit={code.to - 4}
          filename="SKILL.md"
          lang="MD"
          command={COMMAND}
          lines={lines}
          edits={edits}
          fontSize={32}
          lineHeight={46}
          rows={9}
          termHeight={260}
          highlights={[
            {at: c('descW'), until: c('vagueW') - 6, spans: [{row: 2, from: 0, to: BAD.length}], tone: 'api'},
            {at: c('vagueW') - 6, until: c('line:what'), spans: [{row: 2, from: 13, to: BAD.length}], label: 'too vague', tone: 'warm'},
            {at: c('line:what') + 10, until: c('whenW'), spans: [{row: 2, from: 13, to: 13 + FIX.length}], tone: 'csharp'},
            {at: c('whenW'), until: c('checkW'), spans: [{row: 3, from: 2, to: WHEN.length}], tone: 'csharp'},
          ]}
          runs={[
            {at: miss, output: MISSED, lineAt: [miss + 14, c('skipW')]},
            {at: again, output: LOADED, lineAt: [again + 14, c('loadW')]},
          ]}
        />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Module x={540} y={470} w={800} h={160} tone="csharp" label="description = trigger" labelSize={50} Icon={Target} appear={c('tkW') - 8} exit={recap.to - 8} />
        <Tag x={540} y={680} at={c('tkW') + 8} exit={recap.to - 8} text="What it does + when to use it" color={CONCEPT.csharp.main} size={40} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-60px) scale(0.62)', transformOrigin: '50% 0'}}>
          <EndCard day={2} nextDay={3} nextTitle="Bundle a Script Inside a Skill" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={360} at={c('qW')} exit={c('end') - 6} text="Auto-trigger or /command?" color={CONCEPT.csharp.main} size={46} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['fixW', 'vagueW', 'skipW', 'loadW', 'listW', 'tkW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {keyFrames.map((f, i) => (
        <Sfx key={`k${f}`} at={f} name={`key${(i % 4) + 1}`} volume={0.3} />
      ))}
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
