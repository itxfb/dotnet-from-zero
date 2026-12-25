/** Agent Skills Day 8 storyboard: "Use One Skill Across Different Agents" (timed from cues in script.json). */
import React from 'react';
import {Link2} from 'lucide-react';
import {useCurrentFrame} from 'remotion';
import {Captions} from '../../components/Captions';
import {Editor, editorKeyFrames, EdHighlight, EdLine, SYN2} from '../../components/Editor';
import type {Tok} from '../../components/CodeEditor';
import {EndCard} from '../../components/EndCard';
import {Direction} from '../../components/instructor/Instructor';
import {Module, Tag} from '../../components/Module';
import {SeriesBadge} from '../../components/SeriesBadge';
import {Studio} from '../../components/Studio';
import {Sfx, ShotKey, ShotProvider, Within} from '../../engine/direction';
import {CueRef, getScene, ramp, resolveCue, useTimeline} from '../../engine/timeline';
import {C, CONCEPT, FONT} from '../../theme';

const useCues = () => {
  const tl = useTimeline();
  return {c: (r: CueRef) => resolveCue(tl, r), scene: (id: string) => getScene(tl, id)};
};

const COMMANDS = [
  'mkdir -p .agents/skills',
  'mv .claude/skills/commit-message \\',
  '  .agents/skills/',
  'ln -s ../../.agents/skills/commit-message \\',
  '  .claude/skills/commit-message',
];
const CHECK = 'readlink .claude/skills/commit-message';
const OUTPUT = '../../.agents/skills/commit-message';

/** Tiny highlighter for one shell line. */
const sh = (line: string): Tok[] => {
  const cmd = line.match(/^(mkdir -p|mv|ln -s)/);
  if (cmd) return [{t: cmd[0], c: SYN2.method}, {t: line.slice(cmd[0].length), c: SYN2.plain}];
  return [{t: line, c: SYN2.plain}];
};

const STATIC: EdLine[] = COMMANDS.map((t) => ({tokens: sh(t)}));

/** A small pill naming one agent. */
const Agent: React.FC<{name: string; at: number; size?: number}> = ({name, at, size = 44}) => {
  const frame = useCurrentFrame();
  const a = ramp(frame, at - 3, 8);
  return (
    <div
      style={{
        padding: '12px 30px',
        borderRadius: 20,
        background: CONCEPT.csharp.main,
        color: '#063D27',
        fontFamily: FONT.display,
        fontWeight: 800,
        fontSize: size,
        whiteSpace: 'nowrap',
        opacity: a,
        transform: `translateY(${(1 - a) * 16}px)`,
      }}
    >
      {name}
    </div>
  );
};

/** One skills folder and who reads it. */
const Folder: React.FC<{top: number; path: string; at: number; children: React.ReactNode}> = ({top, path, at, children}) => {
  const frame = useCurrentFrame();
  const a = ramp(frame, at - 3, 8);
  return (
    <div
      style={{
        position: 'absolute',
        left: 70,
        width: 940,
        top,
        height: 310,
        boxSizing: 'border-box',
        borderRadius: 32,
        background: 'rgba(14,14,42,0.96)',
        border: `4px solid ${CONCEPT.api.main}`,
        opacity: a,
        transform: `translateX(${(1 - a) * -40}px)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 30,
      }}
    >
      <div style={{fontFamily: FONT.mono, fontVariantLigatures: 'none', fontSize: 62, fontWeight: 700, color: C.paper}}>{path}</div>
      <div style={{fontFamily: FONT.display, fontSize: 34, color: C.muted, marginTop: -16}}>read by</div>
      <div style={{display: 'flex', gap: 24, marginTop: -16}}>{children}</div>
    </div>
  );
};

/** One portability verdict. */
const Verdict: React.FC<{top: number; title: string; code: string; color: string; at: number}> = ({top, title, code, color, at}) => {
  const frame = useCurrentFrame();
  const a = ramp(frame, at - 3, 8);
  return (
    <div
      style={{
        position: 'absolute',
        left: 70,
        width: 940,
        top,
        padding: '34px 0 40px',
        boxSizing: 'border-box',
        borderRadius: 32,
        background: 'rgba(14,14,42,0.96)',
        border: `4px solid ${color}`,
        textAlign: 'center',
        opacity: a,
        transform: `translateY(${(1 - a) * 30}px)`,
      }}
    >
      <div style={{fontFamily: FONT.display, fontWeight: 800, fontSize: 52, color}}>{title}</div>
      <div style={{fontFamily: FONT.mono, fontVariantLigatures: 'none', fontSize: 46, color: C.paper, marginTop: 18, whiteSpace: 'pre'}}>{code}</div>
    </div>
  );
};

/** Frame-0 payoff: the hook, the three commands, the link they make and who reads it. */
const Payoff: React.FC<{exit: number}> = ({exit}) => {
  const frame = useCurrentFrame();
  const fade = 1 - ramp(frame, exit, 10);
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
          opacity: fade,
        }}
      >
        One skill folder.
        <br />
        <span style={{color: CONCEPT.csharp.main}}>3 AI agents.</span>
      </div>
      <Editor
        rect={{x: 40, y: 405, w: 1000, h: 620}}
        enter={-60}
        exit={exit}
        filename="share-skill.sh"
        lang="SH"
        command={CHECK}
        lines={STATIC}
        fontSize={33}
        lineHeight={52}
        rows={5}
        termHeight={190}
        outputSize={38}
        runs={[{at: -40, output: OUTPUT}]}
      />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1048, display: 'flex', justifyContent: 'center', gap: 22, opacity: fade}}>
        <Agent name="Claude Code" at={-20} />
        <Agent name="Codex" at={-20} />
        <Agent name="Copilot" at={-20} />
      </div>
    </>
  );
};

export const SkillsDay08: React.FC = () => {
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

  const toEditor = c('line:move') - 8;
  const toPlain = c('line:plain') - 6;
  const run = c('line:one') - 6;

  const typed: EdLine[] = COMMANDS.map((t, i) => ({
    tokens: sh(t),
    typeAt: i === 0 ? c('line:move') : i === 3 ? c('line:link') - 2 : 'chain',
    speed: i < 3 ? 0.8 : 0.6,
  }));
  const block = (at: number, until: number, row: number, rowEnd: number, to: number): EdHighlight => ({at, until, spans: [{row, rowEnd, from: 0, to}], tone: 'csharp'});

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'codexW', pose: {point: [500, 450]}},
      {at: 'claudeW', pose: {point: [500, 800]}},
      {at: 'moveW', pose: {point: [400, 450]}},
      {at: 'linkW', pose: {point: [400, 580]}},
      {at: 'oneW', pose: 'openToViewer'},
      {at: 'plainW', pose: {point: [500, 500]}},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.4},
      {at: 'threeW', v: 0.9},
      {at: 'line:plain', v: 0.4},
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

      <Within from={code.from - 2} to={toEditor + 2}>
        <div style={{opacity: 1 - ramp(frame, toEditor - 8, 8)}}>
          <Folder top={260} path=".agents/skills/" at={code.from + 4}>
            <Agent name="Codex" at={c('codexW')} />
            <Agent name="Copilot" at={c('codexW') + 16} />
          </Folder>
          <Folder top={620} path=".claude/skills/" at={c('claudeW')}>
            <Agent name="Claude Code" at={c('claudeW') + 6} />
          </Folder>
        </div>
      </Within>

      <Within from={toEditor} to={toPlain + 2}>
        <Editor
          rect={{x: 40, y: 300, w: 1000, h: 640}}
          enter={toEditor}
          exit={toPlain - 10}
          filename="share-skill.sh"
          lang="SH"
          command={CHECK}
          lines={typed}
          fontSize={33}
          lineHeight={52}
          rows={5}
          termHeight={200}
          outputSize={38}
          highlights={[block(c('line:move'), c('line:link') - 4, 1, 2, 34), block(c('line:link') - 4, run, 3, 4, 43)]}
          runs={[{at: run, output: OUTPUT}]}
        />
        <div style={{position: 'absolute', left: 0, right: 0, top: 990, display: 'flex', justifyContent: 'center', gap: 22, opacity: 1 - ramp(frame, toPlain - 8, 8)}}>
          <Agent name="Claude Code" at={c('threeW') - 8} />
          <Agent name="Codex" at={c('threeW')} />
          <Agent name="Copilot" at={c('threeW') + 8} />
        </div>
      </Within>

      <Within from={toPlain} to={code.to + 6}>
        <div style={{opacity: 1 - ramp(frame, code.to - 6, 10)}}>
          <Verdict top={300} title="Travels well" code="name + description" color={CONCEPT.csharp.main} at={c('plainW')} />
          <Verdict top={650} title="May not work elsewhere" code="!`git diff HEAD`" color={CONCEPT.api.main} at={c('extraW')} />
        </div>
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Module x={540} y={470} w={850} h={160} tone="csharp" label="1 real copy + links" labelSize={54} Icon={Link2} appear={c('line:tk') - 4} exit={recap.to - 8} />
        <Tag x={540} y={680} at={c('tkW') - 6} exit={recap.to - 8} text=".agents/skills/" color={CONCEPT.csharp.main} size={48} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-60px) scale(0.62)', transformOrigin: '50% 0'}}>
          <EndCard day={8} nextDay={9} nextTitle="Serve Skills from Your MCP Server" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={360} at={c('qW') - 20} exit={c('end') - 6} text="Codex or Copilot?" color={CONCEPT.csharp.main} size={52} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[code.from - 4, toEditor, toPlain, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['codexW', 'claudeW', 'threeW', 'plainW', 'extraW', 'tkW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {editorKeyFrames(typed)
        .filter((_, i) => i % 3 === 0)
        .map((f) => (
          <Sfx key={`k${f}`} at={f} name="key1" volume={0.18} />
        ))}
      <Sfx at={run} name="key1" volume={0.35} />
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
