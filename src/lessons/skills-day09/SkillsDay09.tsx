/** Agent Skills Day 9 storyboard: "Serve Skills from Your MCP Server" (timed from cues in script.json). */
import React from 'react';
import {Server} from 'lucide-react';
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

/** Tiny highlighter for one line of Python. */
const py = (line: string): Tok[] =>
  line
    .split(/("[^"]*"|\b(?:from|import)\b|\b\d+\b)/)
    .filter(Boolean)
    .map((t) => ({
      t,
      c: t[0] === '"' ? SYN2.string : t === 'from' || t === 'import' ? SYN2.keyword : /^\d+$/.test(t) ? SYN2.number : SYN2.plain,
    }));

const SERVER = [
  'from fastmcp import FastMCP',
  'from fastmcp.skills.provider import (',
  '    SkillsDirectoryProvider)',
  '',
  'mcp = FastMCP("team", providers=[',
  '    SkillsDirectoryProvider("skills")])',
  'mcp.run(transport="http", port=8000)',
];

const SKILL = ['---', 'name: commit-message', 'description: Write a commit message', '---', 'Summarize the staged diff.'];

const CONNECT = ['claude mcp add --transport http \\', '  team http://localhost:8000/mcp', 'claude'];

const plain = (t: string, c = SYN2.plain): Tok[] => [{t, c}];
const skillTokens = (t: string): Tok[] => {
  const m = t.match(/^(\w+:)(.*)$/);
  return m ? [{t: m[1], c: SYN2.type}, {t: m[2], c: SYN2.plain}] : plain(t, t === '---' ? SYN2.punct : SYN2.plain);
};

const STATIC: EdLine[] = SERVER.map((t) => ({tokens: py(t)}));

/** Frame-0 payoff: the hook, the whole server and the skill showing up in Claude Code. */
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
        Skills for your team,
        <br />
        <span style={{color: CONCEPT.csharp.main}}>served by MCP</span>
      </div>
      <Editor
        rect={{x: 40, y: 405, w: 1000, h: 680}}
        enter={-60}
        exit={exit}
        filename="server.py"
        lang="PY"
        command="/skills   (in Claude Code)"
        lines={STATIC}
        fontSize={33}
        lineHeight={52}
        rows={7}
        termHeight={200}
        outputSize={50}
        runs={[{at: -40, output: 'team:commit-message'}]}
      />
    </>
  );
};

export const SkillsDay09: React.FC = () => {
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

  const toServer = c('line:point') - 8;
  const toConnect = c('addW') - 4;
  const start = c('serveW') + 6;
  const list = c('listW');

  const skill: EdLine[] = SKILL.map((t) => ({tokens: skillTokens(t)}));
  const server: EdLine[] = SERVER.map((t, i) => ({
    tokens: py(t),
    typeAt: i === 0 ? toServer + 6 : i === 6 ? c('line:serve') : 'chain',
    speed: 0.45,
  }));
  const connect: EdLine[] = CONNECT.map((t, i) => ({
    tokens: plain(t, i === 2 ? SYN2.method : SYN2.plain),
    typeAt: i === 0 ? toConnect + 6 : 'chain',
    speed: 0.6,
  }));

  const serverHl: EdHighlight[] = [
    {at: c('pointW'), until: c('line:serve') - 4, spans: [{row: 4, rowEnd: 5, from: 0, to: 39}], tone: 'csharp'},
    {at: c('serveW'), until: toConnect, spans: [{row: 6, from: 8, to: 24}], tone: 'api'},
  ];

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'folderW', pose: {point: [500, 450]}},
      {at: 'pointW', pose: {point: [500, 650]}},
      {at: 'serveW', pose: {point: [500, 750]}},
      {at: 'addW', pose: {point: [500, 450]}},
      {at: 'thereW', pose: 'openToViewer'},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.4},
      {at: 'thereW', v: 0.9},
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

      <Within from={code.from - 2} to={toServer + 2}>
        <Editor
          rect={{x: 40, y: 300, w: 1000, h: 400}}
          enter={code.from}
          exit={toServer - 10}
          filename="skills/commit-message/SKILL.md"
          lang="MD"
          lines={skill}
          fontSize={36}
          lineHeight={56}
          rows={5}
          highlights={[{at: c('folderW'), until: toServer, spans: [{row: 1, rowEnd: 2, from: 0, to: 35}], tone: 'csharp'}]}
        />
        <div style={{opacity: 1 - ramp(frame, toServer - 8, 8)}}>
          <Tag x={540} y={810} at={c('installW') - 4} text="pip install fastmcp" color={CONCEPT.csharp.main} size={56} />
          <Tag x={540} y={940} at={c('installW') + 6} text="FastMCP 4.2 or newer" color={CONCEPT.api.main} size={40} />
        </div>
      </Within>

      <Within from={toServer} to={toConnect + 2}>
        <Editor
          rect={{x: 40, y: 300, w: 1000, h: 690}}
          enter={toServer}
          exit={toConnect - 10}
          filename="server.py"
          lang="PY"
          command="python server.py"
          lines={server}
          fontSize={33}
          lineHeight={52}
          rows={7}
          termHeight={200}
          outputSize={36}
          highlights={serverHl}
          runs={[{at: start, output: 'Uvicorn running on http://127.0.0.1:8000'}]}
        />
      </Within>

      <Within from={toConnect} to={code.to + 6}>
        <Editor
          rect={{x: 40, y: 300, w: 1000, h: 500}}
          enter={toConnect}
          exit={code.to - 8}
          filename="new terminal"
          lang="SH"
          command="/skills   (in Claude Code)"
          lines={connect}
          fontSize={36}
          lineHeight={56}
          rows={3}
          termHeight={210}
          outputSize={56}
          runs={[{at: list, output: 'team:commit-message'}]}
        />
        <div style={{opacity: 1 - ramp(frame, code.to - 8, 8)}}>
          <Tag x={540} y={890} at={c('thereW')} text="server name : skill name" color={CONCEPT.csharp.main} size={42} />
          <Tag x={540} y={1000} at={c('thereW') + 8} text="Claude Code 2.1.331+" color={CONCEPT.api.main} size={36} />
        </div>
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Module x={540} y={470} w={850} h={160} tone="csharp" label="Host once, connect" labelSize={56} Icon={Server} appear={c('line:tk') - 4} exit={recap.to - 8} />
        <Tag x={540} y={680} at={c('connectW') - 6} exit={recap.to - 8} text="team:commit-message" color={CONCEPT.csharp.main} size={48} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-60px) scale(0.62)', transformOrigin: '50% 0'}}>
          <EndCard day={9} nextDay={10} nextTitle="Test a Skill with Evals" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={360} at={c('qW') - 20} exit={c('end') - 6} text="Folder or server?" color={CONCEPT.csharp.main} size={52} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[code.from - 4, toServer, toConnect, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['installW', 'thereW', 'tkW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {[...editorKeyFrames(server), ...editorKeyFrames(connect)]
        .filter((_, i) => i % 3 === 0)
        .map((f) => (
          <Sfx key={`k${f}`} at={f} name="key1" volume={0.18} />
        ))}
      <Sfx at={start} name="key1" volume={0.35} />
      <Sfx at={list} name="key1" volume={0.35} />
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
