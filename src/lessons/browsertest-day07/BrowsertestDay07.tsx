/** AI Browser Testing Day 7 storyboard: "Auto-Heal a Broken Test with AI" (timed from cues in script.json). */
import React from 'react';
import {Wrench} from 'lucide-react';
import {useCurrentFrame} from 'remotion';
import {Captions} from '../../components/Captions';
import {Editor, editorKeyFrames, EdEdit, EdLine, SYN2} from '../../components/Editor';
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

const tk = (t: string, c: string = SYN2.plain) => (t ? [{t, c}] : []);
const CMD = 'npx playwright test';
const CODE = [
  "import {test} from '@playwright/test';",
  "test('login', async ({page}) => {",
  "  await page.goto('http://localhost:3000');",
  "  await page.getByRole('button', {name: 'Sign in'}).click();",
  '});',
];
const at = (row: number, s: string) => ({row, from: CODE[row].indexOf(s), to: CODE[row].indexOf(s) + s.length});
const OLD = at(3, 'Sign in');
const FAIL = "Running 1 test using 1 worker\n  ✘ 1 app.spec.ts:2:1 › login (30s)\nwaiting for getByRole('button',\n{ name: 'Sign in' })\n  1 failed";
const PASS = 'Running 1 test using 1 worker\n  ✓ 1 app.spec.ts:2:1 › login (1s)\n  1 passed (2s)';

const Card: React.FC<{y: number; label: string; text: string; words: string; tone: 'api' | 'csharp' | 'dotnet'; exit: number; size?: number}> = (p) => {
  const frame = useCurrentFrame();
  const out = ramp(frame, p.exit, 10);
  const col = CONCEPT[p.tone].main;
  return (
    <div
      style={{
        position: 'absolute',
        left: 70,
        width: 940,
        top: p.y,
        padding: '22px 30px',
        borderRadius: 28,
        background: 'rgba(14,14,42,0.92)',
        border: `3px solid ${hexA(col, 0.8)}`,
        boxShadow: `0 0 36px ${hexA(col, 0.3)}`,
        opacity: 1 - out,
        fontFamily: FONT.display,
      }}
    >
      <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 40, color: col}}>
        <span>{p.label}</span>
        <span>{p.words}</span>
      </div>
      <div style={{marginTop: 10, fontWeight: 500, fontSize: p.size ?? 38, color: C.paper, lineHeight: 1.25, whiteSpace: 'pre-wrap'}}>{p.text}</div>
    </div>
  );
};

/** Frame-0 payoff: hook text over a broken run (before) and the healed, passing run (after). */
const Payoff: React.FC<{exit: number}> = ({exit}) => {
  const frame = useCurrentFrame();
  const out = ramp(frame, exit, 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 40,
          width: 1000,
          top: 205,
          textAlign: 'center',
          fontFamily: FONT.display,
          fontWeight: 800,
          fontSize: 80,
          lineHeight: 1.05,
          color: C.paper,
          opacity: 1 - out,
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
        }}
      >
        Your test broke.
        <br />
        <span style={{color: CONCEPT.csharp.main}}>Let AI fix it</span>
      </div>
      <Card y={500} label="Before" words="✘ failed" tone="api" text={"name: 'Sign in'\nbutton not found"} exit={exit} size={36} />
      <Card y={780} label="After" words="✓ passed" tone="csharp" text={"name: 'Log in'\nAI healed the locator"} exit={exit} size={36} />
    </>
  );
};

export const BrowsertestDay07: React.FC = () => {
  const {c, scene} = useCues();
  const code = scene('code');
  const recap = scene('recap');
  const outro = scene('outro');

  const shots: ShotKey[] = [
    {at: 0, shot: 'code'},
    {at: recap.from - 6, shot: 'teach', dur: 26},
    {at: outro.from - 6, shot: 'outro', dur: 28},
  ];

  const lines: EdLine[] = CODE.map((t, i) => ({
    tokens: tk(t, i === 0 ? SYN2.keyword : i === 1 ? SYN2.method : i === 4 ? SYN2.punct : SYN2.plain),
    typeAt: i === 0 ? code.from + 2 : 'chain',
    speed: 0.08,
  }));

  const edits: EdEdit[] = [{at: c('paW') + 4, row: 3, from: OLD.from, to: OLD.to, text: 'Log in', color: CONCEPT.csharp.main}];

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'hookW', pose: 'shrug'},
      {at: code.from, pose: 'explain'},
      {at: 'rnW', pose: {point: [400, 700]}},
      {at: 'paW', pose: {point: [400, 480]}},
      {at: 'agW', pose: {point: [400, 700]}},
      {at: 'line:ag:end', pose: 'openToViewer'},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.55},
      {at: 'agW', v: 0.9},
      {at: 'line:tk', v: 0.7},
      {at: 'line:bye', v: 0.9},
    ],
    brows: [
      {at: 'line:hook', v: 0.7, hold: 40},
      {at: 'line:q', v: 0.5, hold: 30},
    ],
  };

  const keyFrames = editorKeyFrames(lines, edits);

  return (
    <ShotProvider keys={shots}>
      <Studio direction={direction} />

      <Within from={0} to={code.from + 8}>
        <Payoff exit={code.from - 4} />
      </Within>

      <Within from={code.from - 2} to={code.to + 6}>
        <Editor
          rect={{x: 40, y: 215, w: 1000, h: 900}}
          enter={code.from}
          exit={code.to - 4}
          filename="app.spec.ts"
          lang="TypeScript"
          command={CMD}
          lines={lines}
          edits={edits}
          fontSize={17}
          lineHeight={38}
          rows={5}
          termHeight={420}
          highlights={[
            {at: c('rnW') - 6, until: c('paW') - 2, spans: [at(3, "'Sign in'")], tone: 'api'},
            {at: c('paW') + 20, until: c('agW') - 2, spans: [{row: 3, from: OLD.from, to: OLD.from + 6}], tone: 'csharp'},
          ]}
          runs={[
            {at: c('rnW') + 2, output: FAIL, lineAt: [c('rnW') + 8, c('rnW') + 14, c('rnW') + 20, c('rnW') + 24, c('rnW') + 28]},
            {at: c('agW') - 4, output: PASS, lineAt: [c('agW') + 2, c('agW') + 8, c('agW') + 14]},
          ]}
        />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <Module x={540} y={470} w={760} h={150} tone="csharp" label="Heal" labelSize={40} Icon={Wrench} appear={c('tkW')} exit={recap.to - 8} />
        <Tag x={540} y={720} at={c('tkW') + 12} exit={recap.to - 8} text="Error in, fixed test out" color={CONCEPT.csharp.main} size={38} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-60px) scale(0.62)', transformOrigin: '50% 0'}}>
          <EndCard day={7} nextDay={8} nextTitle="Run AI-Written Tests in CI" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
      </Within>

      <SeriesBadge pulseAt={c('rnW')} />
      <Captions />

      {[recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['hookW', 'rnW', 'paW', 'agW', 'tkW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {keyFrames.map((f, i) => (
        <Sfx key={`k${f}`} at={f} name={`key${(i % 4) + 1}`} volume={0.3} />
      ))}
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
