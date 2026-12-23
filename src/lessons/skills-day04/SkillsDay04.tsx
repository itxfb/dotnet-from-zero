/** Agent Skills Day 4 storyboard: "Split a Long Skill into Reference Files" (timed from cues in script.json). */
import React from 'react';
import {FileText} from 'lucide-react';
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
const OUTPUT = '● Read(…/team-review/sql.md)\ndb.js:12 — use a query parameter';
const DIR = '.claude/skills/team-review/';
const SQL_LINK = '- Touches SQL? Read [sql.md](sql.md)';
const API_LINK = '- Touches an API? Read [api.md](api.md)';

const FRONT = ['---', 'name: team-review', 'description: Reviews my changes. Use', '  when I ask for a review.', '---', 'Review my uncommitted changes.'];

/** SKILL.md before the split: every rule inline. */
const LONG = [...FRONT, '## SQL rules', '- Use query parameters', '- No SELECT *', '## API rules', '- Return errors as JSON', '- (many more rules)'];

/** SKILL.md after the split: the two links are typed in during the demo. */
const SHORT = [...FRONT, SQL_LINK, API_LINK];

/** sql.md */
const SQL = ['## SQL rules', '- Use query parameters', '- No SELECT *'];

/** Tiny highlighter for one line of Markdown. */
const md = (line: string): Tok[] => {
  if (line === '---') return [{t: line, c: SYN2.comment}];
  const key = line.match(/^(name|description):/);
  if (key) return [{t: key[0], c: SYN2.keyword}, {t: line.slice(key[0].length), c: SYN2.string}];
  if (line.startsWith('  ')) return [{t: line, c: SYN2.string}];
  if (line.startsWith('##')) return [{t: line, c: SYN2.method}];
  const link = line.match(/^(.*?)(\[[^\]]+\])(\([^)]+\))$/);
  if (link) return [{t: link[1], c: SYN2.plain}, {t: link[2], c: SYN2.type}, {t: link[3], c: SYN2.string}];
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

/** Frame-0 payoff: hook text over the split folder, the links, and the result. */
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
        Skill too long?
        <br />
        <span style={{color: good}}>Split it up</span>
      </div>
      <Card top={400} color={CONCEPT.api.main} label={DIR}>
        <div style={{fontSize: 38}}>{'├─ SKILL.md   (short)\n├─ sql.md\n└─ api.md'}</div>
      </Card>
      <Card top={662} color={CONCEPT.dotnet.main} label="SKILL.md links to them">
        <div style={{fontSize: 36}}>{`${SQL_LINK}\n${API_LINK}`}</div>
      </Card>
      <Card top={875} color={good} label={`> ${COMMAND}`}>
        <div style={{fontSize: 40, fontWeight: 700, lineHeight: 1.3}}>{OUTPUT}</div>
      </Card>
    </div>
  );
};

export const SkillsDay04: React.FC = () => {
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

  const toSql = c('line:move') - 4;
  const toShort = c('line:link') - 4;
  const long: EdLine[] = LONG.map((t) => ({tokens: md(t)}));
  const sql: EdLine[] = SQL.map((t, i) => ({tokens: md(t), typeAt: i === 0 ? c('moveW') : 'chain', speed: 0.55}));
  const short: EdLine[] = SHORT.map((t, i) => ({
    tokens: md(t),
    typeAt: i === 6 ? c('linkW') - 10 : i === 7 ? 'chain' : undefined,
    speed: 0.55,
  }));
  const run = c('runW') + 14;

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'whyW', pose: {point: [500, 650]}},
      {at: 'fileW', pose: {point: [400, 450]}},
      {at: 'line:link', pose: 'explain'},
      {at: 'whenW', pose: {point: [400, 670]}},
      {at: 'runW', pose: {point: [900, 320]}},
      {at: 'openW', pose: 'openToViewer'},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.6},
      {at: 'openW', v: 0.9},
      {at: 'line:bye', v: 0.9},
    ],
    brows: [
      {at: 'hookW', v: 0.7, hold: 40},
      {at: 'line:q', v: 0.5, hold: 30},
    ],
  };

  const keyFrames = [...editorKeyFrames(sql), ...editorKeyFrames(short)];
  const inSql = frame >= toSql && frame < toShort;
  const rect = {x: 40, y: 285, w: 1000, h: 855};

  return (
    <ShotProvider keys={shots}>
      <Studio direction={direction} />

      <Within from={0} to={code.from + 8}>
        <Payoff exit={code.from - 4} />
      </Within>

      <Within from={code.from - 2} to={code.to + 6}>
        <div style={{opacity: ramp(frame, code.from, 8) * (1 - ramp(frame, code.to - 6, 10))}}>
          <Chip top={205} text={`${DIR}${inSql ? 'sql.md' : 'SKILL.md'}`} color={inSql ? CONCEPT.api.main : CONCEPT.dotnet.main} />
        </div>
      </Within>

      <Within from={code.from - 2} to={toSql}>
        <Editor
          rect={rect}
          enter={code.from}
          exit={toSql - 6}
          filename="SKILL.md"
          lang="MD"
          lines={long}
          fontSize={34}
          lineHeight={50}
          rows={12}
          highlights={[{at: c('whyW'), until: toSql, spans: [{row: 6, rowEnd: 11, from: 0, to: 36}], label: 'loads on every review', tone: 'api'}]}
        />
      </Within>

      <Within from={toSql - 1} to={toShort}>
        <Editor
          rect={rect}
          enter={toSql - 1}
          exit={toShort - 6}
          filename="sql.md"
          lang="MD"
          lines={sql}
          fontSize={36}
          lineHeight={56}
          rows={7}
          highlights={[{at: c('fileW') + 8, until: toShort, spans: [{row: 0, rowEnd: 2, from: 0, to: 40}], tone: 'api'}]}
        />
      </Within>

      <Within from={toShort - 1} to={code.to + 6}>
        <Editor
          rect={rect}
          enter={toShort - 1}
          exit={code.to - 4}
          filename="SKILL.md"
          lang="MD"
          command={COMMAND}
          lines={short}
          fontSize={32}
          lineHeight={46}
          rows={8}
          termHeight={270}
          highlights={[
            {at: c('whenW'), until: run, spans: [{row: 6, from: 2, to: 14}, {row: 7, from: 2, to: 17}], label: 'says when to read it', tone: 'api'},
            {at: run, until: code.to, spans: [{row: 6, from: 0, to: SQL_LINK.length}], tone: 'csharp'},
          ]}
          runs={[{at: run, output: OUTPUT, lineAt: [c('openW'), c('openW') + 14]}]}
        />
        {frame >= c('skipW') - 8 ? (
          <div style={{opacity: ramp(frame, c('skipW') - 8, 8) * (1 - ramp(frame, code.to - 6, 10))}}>
            <Chip top={778} text="No SQL change? sql.md can wait" color={CONCEPT.api.main} />
          </div>
        ) : null}
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Module x={540} y={470} w={850} h={160} tone="csharp" label="SKILL.md = short + links" labelSize={50} Icon={FileText} appear={c('line:tk') - 4} exit={recap.to - 8} />
        <Tag x={540} y={680} at={c('tkW') + 8} exit={recap.to - 8} text="Details load when needed" color={CONCEPT.csharp.main} size={40} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-60px) scale(0.62)', transformOrigin: '50% 0'}}>
          <EndCard day={4} nextDay={5} nextTitle="Feed Your Live Git Diff into a Skill" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={360} at={c('qW')} exit={c('end') - 6} text="API docs or style rules?" color={CONCEPT.csharp.main} size={46} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[toSql - 4, toShort - 4, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['whyW', 'whenW', 'openW', 'skipW', 'tkW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {keyFrames.map((f, i) => (
        <Sfx key={`k${f}-${i}`} at={f} name={`key${(i % 4) + 1}`} volume={0.3} />
      ))}
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
