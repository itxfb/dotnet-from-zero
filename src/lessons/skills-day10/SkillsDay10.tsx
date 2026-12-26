/** Agent Skills Day 10 storyboard: "Test a Skill with Evals" (timed from cues in script.json). */
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Captions} from '../../components/Captions';
import {Editor, editorKeyFrames, EdHighlight, EdLine, SYN2} from '../../components/Editor';
import type {Tok} from '../../components/CodeEditor';
import {EndCard} from '../../components/EndCard';
import {Direction} from '../../components/instructor/Instructor';
import {Tag} from '../../components/Module';
import {SeriesBadge} from '../../components/SeriesBadge';
import {Studio} from '../../components/Studio';
import {Sfx, ShotKey, ShotProvider, Within} from '../../engine/direction';
import {CueRef, getScene, ramp, resolveCue, useTimeline} from '../../engine/timeline';
import {C, CONCEPT, FONT} from '../../theme';

const useCues = () => {
  const tl = useTimeline();
  return {c: (r: CueRef) => resolveCue(tl, r), scene: (id: string) => getScene(tl, id)};
};

/** Tiny highlighter for one line of JSON: keys, strings, numbers. */
const json = (line: string): Tok[] =>
  line
    .split(/("[^"]*"\s*:|"[^"]*"|\b\d+\b)/)
    .filter(Boolean)
    .map((t) => ({
      t,
      c: t[0] === '"' ? (t.endsWith(':') ? SYN2.type : SYN2.string) : /^\d+$/.test(t) ? SYN2.number : SYN2.punct,
    }));

const EVALS = [
  '{',
  '  "skill_name": "commit-message",',
  '  "evals": [{',
  '    "id": 1,',
  '    "prompt": "Write my commit message",',
  '    "expected_output": "One short line",',
  '    "expectations": [',
  '      "Under 50 characters",',
  '      "Starts with a verb"]',
  '  }]',
  '}',
];

const ASK = ['/plugin install skill-creator@claude-plugins-official', '', 'evaluate my commit-message skill', 'with skill-creator, vs no skill'];

const COMMAND = 'evaluate commit-message with skill-creator';
const WITH = 'with skill:    2/2 passed';
const WITHOUT = 'without skill: 0/2 passed';
const FILE = 'commit-message/evals/evals.json';

/** The scores are one sample run, not a promise: say so on screen. */
const ExampleNote: React.FC<{y: number; at: number; exit: number}> = ({y, at, exit}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        right: 72,
        top: y,
        fontFamily: FONT.display,
        fontWeight: 600,
        fontSize: 30,
        color: CONCEPT.api.main,
        opacity: ramp(frame, at, 8) * (1 - ramp(frame, exit, 8)),
      }}
    >
      example result
    </div>
  );
};

/** Frame-0 payoff: the hook, the whole eval file and its with/without score. */
const Payoff: React.FC<{exit: number}> = ({exit}) => {
  const frame = useCurrentFrame();
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 40,
          width: 1000,
          top: 170,
          textAlign: 'center',
          fontFamily: FONT.display,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.08,
          color: C.paper,
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
          opacity: 1 - ramp(frame, exit, 10),
        }}
      >
        Does your skill
        <br />
        <span style={{color: CONCEPT.csharp.main}}>actually work?</span>
      </div>
      <Editor
        rect={{x: 40, y: 390, w: 1000, h: 752}}
        enter={-60}
        exit={exit}
        filename={FILE}
        lang="JSON"
        command={COMMAND}
        lines={EVALS.map((t) => ({tokens: json(t)}))}
        fontSize={29}
        lineHeight={38}
        rows={11}
        termHeight={230}
        outputSize={42}
        runs={[{at: -40, output: `${WITH}\n${WITHOUT}`}]}
      />
      <ExampleNote y={930} at={-20} exit={exit} />
    </>
  );
};

export const SkillsDay10: React.FC = () => {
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

  const toFile = code.from;
  const toAsk = c('line:install') + 24;
  const run = c('runW');

  // braces and the skill name first, then the prompt, then the checks
  const starts: Record<number, number> = {0: c('fileW'), 3: c('promptW') - 4, 6: c('checksW') - 4};
  const evals: EdLine[] = EVALS.map((t, i) => ({tokens: json(t), typeAt: starts[i] ?? 'chain', speed: 0.4}));
  const ask: EdLine[] = ASK.map((t, i) => ({
    tokens: [{t, c: i === 0 ? SYN2.method : SYN2.plain}],
    typeAt: i === 0 ? toAsk + 8 : i === 2 ? c('askW') - 2 : 'chain',
    speed: i === 0 ? 0.35 : 0.5,
  }));

  const evalHl: EdHighlight[] = [
    {at: c('promptW') + 20, until: c('checksW') - 4, spans: [{row: 4, from: 4, to: 40}], tone: 'csharp'},
    {at: c('checksW') + 26, until: toAsk, spans: [{row: 7, rowEnd: 8, from: 6, to: 27}], tone: 'api'},
  ];

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'fileW', pose: {point: [500, 420]}},
      {at: 'promptW', pose: {point: [500, 560]}},
      {at: 'checksW', pose: {point: [500, 680]}},
      {at: 'installW', pose: {point: [500, 420]}},
      {at: 'runW', pose: {point: [500, 700]}},
      {at: 'passW', pose: 'openToViewer'},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.4},
      {at: 'passW', v: 0.9},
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

      <Within from={toFile} to={toAsk + 2}>
        <Editor
          rect={{x: 40, y: 300, w: 1000, h: 590}}
          enter={toFile}
          exit={toAsk - 10}
          filename={FILE}
          lang="JSON"
          lines={evals}
          fontSize={31}
          lineHeight={43}
          rows={11}
          highlights={evalHl}
        />
        <div style={{opacity: 1 - ramp(frame, toAsk - 8, 8)}}>
          <Tag x={540} y={990} at={c('fileW')} text="inside .claude/skills/" color={CONCEPT.csharp.main} size={42} />
        </div>
      </Within>

      <Within from={toAsk} to={code.to + 6}>
        <Editor
          rect={{x: 40, y: 320, w: 1000, h: 560}}
          enter={toAsk}
          exit={code.to - 8}
          filename="Claude Code"
          lang=">_"
          command={COMMAND}
          lines={ask}
          fontSize={27}
          lineHeight={52}
          rows={4}
          termHeight={240}
          outputSize={50}
          runs={[{at: run, output: `${WITH}\n${WITHOUT}`, lineAt: [run + 14, c('onlyW')]}]}
        />
        <ExampleNote y={660} at={run + 14} exit={code.to - 8} />
        <div style={{opacity: 1 - ramp(frame, code.to - 8, 8)}}>
          <Tag x={540} y={990} at={c('passW')} text="the skill made the difference" color={CONCEPT.csharp.main} size={42} />
        </div>
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Tag x={540} y={470} at={c('tkW') - 4} exit={recap.to - 8} text="Same score both ways?" color={CONCEPT.api.main} size={58} />
        <Tag x={540} y={670} at={c('fixW') - 4} exit={recap.to - 8} text="Fix your skill" color={CONCEPT.csharp.main} size={72} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-60px) scale(0.74)', transformOrigin: '50% 0'}}>
          <EndCard day={10} nextDay={1} nextTitle="Tell Your Agent to Keep Diffs Small" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={420} at={c('qW') - 20} exit={c('end') - 6} text="Prompts or checks?" color={CONCEPT.csharp.main} size={52} />
        <Tag x={540} y={420} at={c('plug')} text="NEW: Reviewable AI PRs" color={CONCEPT.api.main} size={46} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[code.from - 4, toAsk, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['passW', 'tkW', 'fixW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {[...editorKeyFrames(evals), ...editorKeyFrames(ask)]
        .filter((_, i) => i % 3 === 0)
        .map((f) => (
          <Sfx key={`k${f}`} at={f} name="key1" volume={0.18} />
        ))}
      <Sfx at={run} name="key1" volume={0.35} />
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
