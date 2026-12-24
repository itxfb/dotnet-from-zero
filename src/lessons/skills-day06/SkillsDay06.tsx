/** Agent Skills Day 6 storyboard: "Lock a Risky Skill to Manual Runs" (timed from cues in script.json). */
import React from 'react';
import {Lock} from 'lucide-react';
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
import {C, CONCEPT, FONT} from '../../theme';

const useCues = () => {
  const tl = useTimeline();
  return {c: (r: CueRef) => resolveCue(tl, r), scene: (id: string) => getScene(tl, id)};
};

const PATH = '.claude/skills/deploy/SKILL.md';
const LOCK = 'disable-model-invocation: true';
const SKILL = ['---', 'name: deploy', 'description: Deploy to production.', LOCK, '---', '', 'Run ./deploy.sh prod'];
const LOCK_ROW = 3;

/** Tiny highlighter for one line of SKILL.md. */
const md = (line: string): Tok[] => {
  if (line === '---') return [{t: line, c: SYN2.comment}];
  const key = line.match(/^(name|description|disable-model-invocation):/);
  if (key) return [{t: key[0], c: SYN2.keyword}, {t: line.slice(key[0].length), c: SYN2.string}];
  return [{t: line, c: SYN2.plain}];
};

/** Frame-0 payoff: the finished skill and what the one line changes. */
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
          fontSize: 96,
          lineHeight: 1.08,
          color: C.paper,
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
          opacity: 1 - ramp(frame, exit, 10),
        }}
      >
        Lock your
        <br />
        <span style={{color: CONCEPT.csharp.main}}>risky skills</span>
      </div>
      <Editor
        rect={{x: 40, y: 405, w: 1000, h: 730}}
        enter={-60}
        exit={exit}
        filename="SKILL.md"
        lang="MD"
        command="claude"
        lines={SKILL.map((t) => ({tokens: md(t)}))}
        fontSize={38}
        lineHeight={50}
        rows={7}
        termHeight={240}
        highlights={[{at: -20, until: exit + 30, spans: [{row: LOCK_ROW, rowEnd: LOCK_ROW, from: 0, to: 38}], tone: 'csharp'}]}
        runs={[{at: -40, output: '> ship it  ✗ not run\n> /deploy  ✓ runs'}]}
      />
    </>
  );
};

export const SkillsDay06: React.FC = () => {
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

  const run1 = c('shipW') + 10;
  const run2 = c('typeW') + 14;
  const lines: EdLine[] = SKILL.map((t, i) => ({
    tokens: md(t),
    typeAt: i === LOCK_ROW ? c('addW') + 4 : undefined,
    speed: 1.6,
  }));

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'riskW', pose: {point: [400, 700]}},
      {at: 'autoW', pose: 'shrug'},
      {at: 'addW', pose: {point: [400, 560]}},
      {at: 'shipW', pose: {point: [900, 320]}},
      {at: 'noW', pose: 'openToViewer'},
      {at: 'typeW', pose: {point: [900, 320]}},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.6},
      {at: 'noW', v: 0.9},
      {at: 'line:bye', v: 0.9},
    ],
    brows: [
      {at: 'hookW', v: 0.7, hold: 40},
      {at: 'line:q', v: 0.5, hold: 30},
    ],
  };

  const keyFrames = editorKeyFrames(lines);

  return (
    <ShotProvider keys={shots}>
      <Studio direction={direction} />

      <Within from={0} to={code.from + 8}>
        <Payoff exit={code.from - 4} />
      </Within>

      <Within from={code.from - 2} to={code.to + 6}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 205, display: 'flex', justifyContent: 'center', opacity: ramp(frame, code.from, 8) * (1 - ramp(frame, code.to - 6, 10))}}>
          <div
            style={{
              padding: '10px 26px',
              borderRadius: 18,
              background: 'rgba(14,14,42,0.94)',
              border: `3px solid ${CONCEPT.dotnet.main}`,
              fontFamily: FONT.mono,
              fontSize: 34,
              color: C.paper,
              whiteSpace: 'nowrap',
            }}
          >
            {PATH}
          </div>
        </div>
        <Editor
          rect={{x: 40, y: 300, w: 1000, h: 800}}
          enter={code.from}
          exit={code.to - 4}
          filename="SKILL.md"
          lang="MD"
          command={frame < run2 ? 'claude "ship it"' : 'claude "/deploy"'}
          lines={lines}
          fontSize={38}
          lineHeight={58}
          rows={7}
          termHeight={250}
          highlights={[
            {at: c('riskW') - 4, until: c('autoW') - 4, spans: [{row: 6, rowEnd: 6, from: 0, to: 38}], label: 'goes live', tone: 'api'},
            {at: c('autoW'), until: c('addW') - 2, spans: [{row: 1, rowEnd: 2, from: 0, to: 38}], label: 'Claude reads this', tone: 'dotnet'},
            {at: c('addW'), until: code.to, spans: [{row: LOCK_ROW, rowEnd: LOCK_ROW, from: 0, to: 38}], label: c('noW') <= frame ? 'you only' : undefined, tone: 'csharp'},
          ]}
          runs={[
            {at: run1, output: '● deploy skill did not run'},
            {at: run2, output: '● Bash(./deploy.sh prod)'},
          ]}
        />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Module x={540} y={470} w={900} h={160} tone="csharp" label="Side effects = manual" labelSize={54} Icon={Lock} appear={c('line:tk') - 4} exit={recap.to - 8} />
        <Tag x={540} y={680} at={c('tkW') - 8} exit={recap.to - 8} text="deploy · commit · send" color={CONCEPT.csharp.main} size={44} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-60px) scale(0.62)', transformOrigin: '50% 0'}}>
          <EndCard day={6} nextDay={7} nextTitle="Audit a Downloaded Skill Before Use" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={360} at={c('qW')} exit={c('end') - 6} text="deploy or commit?" color={CONCEPT.csharp.main} size={52} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[code.from - 4, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['riskW', 'noW', 'runsW', 'tkW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {keyFrames.map((f, i) => (
        <Sfx key={`k${f}-${i}`} at={f} name={`key${(i % 4) + 1}`} volume={0.3} />
      ))}
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
