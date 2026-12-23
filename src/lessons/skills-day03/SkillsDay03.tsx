/** Agent Skills Day 3 storyboard: "Bundle a Script Inside a Skill" (timed from cues in script.json). */
import React from 'react';
import {FileTerminal} from 'lucide-react';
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

const RUN_LINE = 'bash "${CLAUDE_SKILL_DIR}/scripts/todos.sh"';
const GREP = 'git grep -n "TODO" -- src';
const COMMAND = 'claude "/find-todos"';
const OUTPUT = '● Bash(bash …/scripts/todos.sh)\nsrc/api.js:8:// TODO: retry\nsrc/app.js:3:// TODO: log errors';
const DIR = '.claude/skills/find-todos/';

/** .claude/skills/find-todos/SKILL.md (the last two rows are typed in during the demo). */
const SKILL = [
  '---',
  'name: find-todos',
  'description: Lists open TODOs. Use when',
  '  I ask what is left to do.',
  '---',
  'Run this script and report each line:',
  RUN_LINE,
];

/** Tiny highlighter for one line of SKILL.md. */
const md = (line: string): Tok[] => {
  if (line === '---') return [{t: line, c: SYN2.comment}];
  const key = line.match(/^(name|description):/);
  if (key) return [{t: key[0], c: SYN2.keyword}, {t: line.slice(key[0].length), c: SYN2.string}];
  if (line.startsWith('  ')) return [{t: line, c: SYN2.string}];
  if (line === RUN_LINE)
    return [
      {t: 'bash', c: SYN2.method},
      {t: ' "', c: SYN2.string},
      {t: '${CLAUDE_SKILL_DIR}', c: SYN2.type},
      {t: '/scripts/todos.sh"', c: SYN2.string},
    ];
  return [{t: line, c: SYN2.plain}];
};

/** scripts/todos.sh */
const SCRIPT: Tok[][] = [
  [{t: '#!/bin/bash', c: SYN2.comment}],
  [{t: '# open TODOs in src/', c: SYN2.comment}],
  [{t: 'git grep', c: SYN2.method}, {t: ' -n ', c: SYN2.plain}, {t: '"TODO"', c: SYN2.string}, {t: ' -- src', c: SYN2.plain}],
];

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

/** Frame-0 payoff: hook text over the skill folder, the line that runs the script, and the result. */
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
        Your skill can
        <br />
        <span style={{color: good}}>run a script</span>
      </div>
      <Card top={400} color={CONCEPT.api.main} label={DIR}>
        <div style={{fontSize: 36}}>{'├─ SKILL.md\n└─ scripts/todos.sh'}</div>
      </Card>
      <Card top={602} color={CONCEPT.dotnet.main} label="SKILL.md says">
        <div style={{fontSize: 34}}>{RUN_LINE}</div>
      </Card>
      <Card top={762} color={good} label={`> ${COMMAND}`}>
        <div style={{fontSize: 40, fontWeight: 700, lineHeight: 1.3}}>{OUTPUT.split('\n').slice(1).join('\n')}</div>
      </Card>
    </div>
  );
};

export const SkillsDay03: React.FC = () => {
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

  const swap = c('line:tell') - 4;
  const script: EdLine[] = SCRIPT.map((tokens, i) => ({tokens, typeAt: i === 2 ? c('fileW') + 8 : undefined, speed: 0.9}));
  const skill: EdLine[] = SKILL.map((t, i) => ({
    tokens: md(t),
    typeAt: i === 5 ? c('tellW') - 6 : i === 6 ? 'chain' : undefined,
    speed: 0.6,
  }));
  const run = c('runW') + 14;

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'folderW', pose: {point: [540, 240]}},
      {at: 'fileW', pose: {point: [500, 480]}},
      {at: 'line:tell', pose: 'explain'},
      {at: 'varW', pose: {point: [500, 650]}},
      {at: 'runW', pose: {point: [900, 320]}},
      {at: 'readW', pose: 'openToViewer'},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.6},
      {at: 'readW', v: 0.9},
      {at: 'line:bye', v: 0.9},
    ],
    brows: [
      {at: 'hookW', v: 0.7, hold: 40},
      {at: 'line:q', v: 0.5, hold: 30},
    ],
  };

  const keyFrames = [...editorKeyFrames(script), ...editorKeyFrames(skill)];
  const inScript = frame < swap;

  return (
    <ShotProvider keys={shots}>
      <Studio direction={direction} />

      <Within from={0} to={code.from + 8}>
        <Payoff exit={code.from - 4} />
      </Within>

      <Within from={code.from - 2} to={code.to + 6}>
        <div style={{opacity: ramp(frame, code.from, 8) * (1 - ramp(frame, code.to - 6, 10))}}>
          <Chip
            top={205}
            text={inScript ? `${DIR}scripts/` : `${DIR}SKILL.md`}
            color={inScript ? CONCEPT.api.main : CONCEPT.dotnet.main}
          />
        </div>
      </Within>

      <Within from={code.from - 2} to={swap}>
        <Editor
          rect={{x: 40, y: 285, w: 1000, h: 855}}
          enter={code.from}
          exit={swap - 6}
          filename="todos.sh"
          lang="SH"
          lines={script}
          fontSize={36}
          lineHeight={56}
          rows={7}
          highlights={[{at: c('gitW'), until: swap, spans: [{row: 2, from: 0, to: GREP.length}], label: 'prints file:line:text', tone: 'csharp'}]}
        />
      </Within>

      <Within from={swap - 1} to={code.to + 6}>
        <Editor
          rect={{x: 40, y: 285, w: 1000, h: 855}}
          enter={swap - 1}
          exit={code.to - 4}
          filename="SKILL.md"
          lang="MD"
          command={COMMAND}
          lines={skill}
          fontSize={32}
          lineHeight={46}
          rows={7}
          termHeight={300}
          highlights={[
            {at: c('varW') - 14, until: run, spans: [{row: 6, from: 6, to: 25}], label: "this skill's folder", tone: 'api'},
            {at: run, until: code.to, spans: [{row: 6, from: 0, to: RUN_LINE.length}], tone: 'csharp'},
          ]}
          runs={[{at: run, output: OUTPUT, lineAt: [c('outW'), c('readW'), c('readW') + 5]}]}
        />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Module x={540} y={470} w={800} h={160} tone="csharp" label="scripts/ = exact steps" labelSize={50} Icon={FileTerminal} appear={c('tkW') - 8} exit={recap.to - 8} />
        <Tag x={540} y={680} at={c('tkW') + 8} exit={recap.to - 8} text="Same commands every run" color={CONCEPT.csharp.main} size={40} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-60px) scale(0.62)', transformOrigin: '50% 0'}}>
          <EndCard day={3} nextDay={4} nextTitle="Split a Long Skill into Reference Files" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={360} at={c('qW')} exit={c('end') - 6} text="Bash or Python?" color={CONCEPT.csharp.main} size={52} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[swap - 4, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['folderW', 'gitW', 'varW', 'outW', 'tkW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {keyFrames.map((f, i) => (
        <Sfx key={`k${f}-${i}`} at={f} name={`key${(i % 4) + 1}`} volume={0.3} />
      ))}
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
