/** Agent Skills Day 1 storyboard: "Write Your First SKILL.md" (timed from cues in script.json). */
import React from 'react';
import {Repeat} from 'lucide-react';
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

/** The whole of .claude/skills/commit-message/SKILL.md. */
const SKILL = [
  '---',
  'name: commit-message',
  'description: Writes git commit messages.',
  '  Use when I ask to commit changes.',
  '---',
  '1. Run git diff --staged',
  '2. Summary line under 50 characters',
  '3. Start it with a verb',
  '4. Add one bullet per change',
];
const OUTPUT = 'Add retry to login request\n\n- Retry failed calls 3 times\n- Log each failed attempt';
const COMMAND = 'claude -p "/commit-message"';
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

const whole = (row: number) => ({row, from: 0, to: SKILL[row].length});

const PathChip: React.FC<{top: number; glow?: number}> = ({top, glow = 0}) => {
  const col = CONCEPT.csharp.main;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center'}}>
      <div
        style={{
          padding: '10px 26px',
          borderRadius: 18,
          background: 'rgba(14,14,42,0.94)',
          border: `3px solid ${hexA(col, 0.5 + 0.5 * glow)}`,
          boxShadow: `0 0 ${36 * glow}px ${hexA(col, 0.6)}`,
          fontFamily: FONT.mono,
          fontVariantLigatures: 'none',
          fontSize: 34,
          color: C.paper,
          whiteSpace: 'nowrap',
        }}
      >
        {PATH}
      </div>
    </div>
  );
};

/** Frame-0 payoff: hook text over the finished skill file and what it produces. */
const Payoff: React.FC<{exit: number}> = ({exit}) => {
  const frame = useCurrentFrame();
  const out = ramp(frame, exit, 10);
  const col = CONCEPT.csharp.main;
  const box = {
    position: 'absolute' as const,
    left: 70,
    width: 940,
    boxSizing: 'border-box' as const,
    borderRadius: 28,
    background: 'rgba(14,14,42,0.96)',
    fontFamily: FONT.mono,
    fontVariantLigatures: 'none' as const,
    whiteSpace: 'pre' as const,
  };
  return (
    <div style={{opacity: 1 - out}}>
      <div
        style={{
          position: 'absolute',
          left: 40,
          width: 1000,
          top: 180,
          textAlign: 'center',
          fontFamily: FONT.display,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.08,
          color: C.paper,
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
        }}
      >
        Explain it once.
        <br />
        <span style={{color: col}}>AI reuses it.</span>
      </div>
      <PathChip top={398} />
      <div style={{...box, top: 472, padding: '18px 34px', border: '2px solid rgba(214,208,255,0.2)', fontSize: 32, lineHeight: 1.4}}>
        {SKILL.slice(0, 7).map((line) => (
          <div key={line}>
            {md(line).map((tok, i) => (
              <span key={i} style={{color: tok.c}}>
                {tok.t}
              </span>
            ))}
          </div>
        ))}
        <div style={{color: C.muted}}>...</div>
      </div>
      <div style={{...box, top: 890, padding: '14px 34px', border: `4px solid ${col}`, boxShadow: `0 0 40px ${hexA(col, 0.35)}`}}>
        <div style={{fontSize: 30, color: C.muted}}>{`> ${COMMAND}`}</div>
        <div style={{fontSize: 46, fontWeight: 700, color: C.paper, marginTop: 8}}>{OUTPUT.split('\n')[0]}</div>
        <div style={{fontSize: 32, color: C.paper, marginTop: 6, lineHeight: 1.3}}>{OUTPUT.split('\n').slice(2).join('\n')}</div>
      </div>
    </div>
  );
};

export const SkillsDay01: React.FC = () => {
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

  const typeAt: EdLine['typeAt'][] = [code.from + 18,c('nameW'), c('descW') - 8, 'chain', 'chain', c('stepsW') - 10, 'chain', 'chain', 'chain'];
  const lines: EdLine[] = SKILL.map((t, i) => ({tokens: md(t), typeAt: typeAt[i], speed: 0.5}));

  const run = c('runW') + 6;

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'hookW', pose: 'shrug'},
      {at: 'skillW', pose: 'openToViewer'},
      {at: code.from, pose: 'explain'},
      {at: 'folderW', pose: {point: [540, 250]}},
      {at: 'descW', pose: {point: [500, 500]}},
      {at: 'stepsW', pose: 'explain'},
      {at: 'runW', pose: {point: [900, 320]}},
      {at: 'outW', pose: 'openToViewer'},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.6},
      {at: 'outW', v: 0.9},
      {at: 'line:tk', v: 0.7},
      {at: 'line:bye', v: 0.9},
    ],
    brows: [
      {at: 'line:hook', v: 0.7, hold: 40},
      {at: 'line:q', v: 0.5, hold: 30},
    ],
  };

  const keyFrames = editorKeyFrames(lines);
  const chipGlow = ramp(frame, c('folderW'), 6) * (1 - ramp(frame, c('nameW'), 10));

  return (
    <ShotProvider keys={shots}>
      <Studio direction={direction} />

      <Within from={0} to={code.from + 8}>
        <Payoff exit={code.from - 4} />
      </Within>

      <Within from={code.from - 2} to={code.to + 6}>
        <div style={{opacity: ramp(frame, code.from, 8) * (1 - ramp(frame, code.to - 6, 10))}}>
          <PathChip top={205} glow={chipGlow} />
        </div>
        <Editor
          rect={{x: 40, y: 285, w: 1000, h: 855}}
          enter={code.from}
          exit={code.to - 4}
          filename="SKILL.md"
          lang="MD"
          command={COMMAND}
          lines={lines}
          fontSize={32}
          lineHeight={46}
          rows={9}
          termHeight={325}
          highlights={[
            {at: c('nameW'), until: c('descW'), spans: [whole(1)], tone: 'csharp'},
            {at: c('descW'), until: c('stepsW') - 10, spans: [whole(2), whole(3)], tone: 'api'},
            {at: c('stepsW'), until: run, spans: [{row: 5, rowEnd: 8, from: 0, to: SKILL[6].length}], tone: 'csharp'},
          ]}
          runs={[{at: run, output: OUTPUT, lineAt: [run + 14, run + 18, run + 22, run + 28]}]}
        />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Module x={540} y={470} w={800} h={160} tone="csharp" label="Write once, reuse" labelSize={52} Icon={Repeat} appear={c('tkW') - 8} exit={recap.to - 8} />
        <Tag x={540} y={680} at={c('tkW') + 8} exit={recap.to - 8} text="One folder + one SKILL.md" color={CONCEPT.csharp.main} size={40} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-60px) scale(0.62)', transformOrigin: '50% 0'}}>
          <EndCard day={1} nextDay={2} nextTitle="Fix a Skill That Never Triggers" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={360} at={c('qW')} exit={c('end') - 6} text="Commits or code reviews?" color={CONCEPT.csharp.main} size={46} />
      </Within>

      <SeriesBadge pulseAt={c('skillW')} />
      <Captions />

      {[recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['skillW', 'folderW', 'runW', 'outW', 'tkW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {keyFrames.map((f, i) => (
        <Sfx key={`k${f}`} at={f} name={`key${(i % 4) + 1}`} volume={0.3} />
      ))}
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
