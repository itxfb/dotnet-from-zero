/** Reviewable AI PRs Day 4 storyboard: "Hide Generated Files from PR Diffs" (timed from cues in script.json). */
import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Captions} from '../../components/Captions';
import {Editor, editorKeyFrames, EdHighlight, EdLine, SYN2} from '../../components/Editor';
import type {Tok} from '../../components/CodeEditor';
import {EndCard} from '../../components/EndCard';
import {Direction} from '../../components/instructor/Instructor';
import {Tag} from '../../components/Module';
import {SeriesBadge} from '../../components/SeriesBadge';
import {Studio} from '../../components/Studio';
import {Sfx, ShotKey, ShotProvider, Within} from '../../engine/direction';
import {CueRef, getScene, pop, ramp, resolveCue, useTimeline} from '../../engine/timeline';
import {C, CONCEPT, FONT, hexA} from '../../theme';

const useCues = () => {
  const tl = useTimeline();
  return {c: (r: CueRef) => resolveCue(tl, r), scene: (id: string) => getScene(tl, id)};
};

const RULES = ['src/gen/**  linguist-generated', '*.snap      linguist-generated'];

const attr = (line: string): Tok[] => {
  const at = line.indexOf('linguist');
  return [{t: line.slice(0, at), c: SYN2.string}, {t: line.slice(at), c: SYN2.keyword}];
};

const COMMAND = 'git check-attr linguist-generated -- $(git ls-files src)';
const OUTPUT = [
  'src/cart.snap: linguist-generated: set',
  'src/cart.ts: linguist-generated: unspecified',
  'src/gen/api.ts: linguist-generated: set',
].join('\n');

const TERM = {commandSize: 27, outputSize: 34, termHeight: 244};

type DiffFile = {name: string; lines: string[]; generated: boolean};
const API: DiffFile = {name: 'src/gen/api.ts', generated: true, lines: ['+ export type User = {', '+   id: string;', '+   email: string;']};
const CART: DiffFile = {name: 'src/cart.ts', generated: false, lines: ['- return price;', '+ return price * qty;']};
const SNAP: DiffFile = {name: 'src/cart.snap', generated: true, lines: ['+ exports[`total 1`] = `42`;']};

const LINE_H = 44;
const HEAD_H = 62;
const FOLD_H = 112;

/**
 * One file in a simplified GitHub "Files changed" view. `fold` 0 = diff shown,
 * 1 = collapsed behind "Load diff".
 */
const FileBox: React.FC<{file: DiffFile; fold: number; press?: number}> = ({file, fold, press = 0}) => {
  const openH = file.lines.length * LINE_H + 16;
  const h = openH + (FOLD_H - openH) * fold;
  return (
    <div style={{borderRadius: 18, border: '2px solid rgba(214,208,255,0.2)', overflow: 'hidden', background: '#101030'}}>
      <div style={{height: HEAD_H, padding: '0 24px', display: 'flex', alignItems: 'center', background: '#1A1A44', fontFamily: FONT.mono, fontSize: 29, color: C.paper}}>
        {file.name}
      </div>
      <div style={{position: 'relative', height: h, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 8, opacity: 1 - fold}}>
          {file.lines.map((l) => {
            const col = l.startsWith('+') ? CONCEPT.csharp.main : '#FF6B81';
            return (
              <div key={l} style={{height: LINE_H, lineHeight: `${LINE_H}px`, padding: '0 24px', background: hexA(col, 0.14), fontFamily: FONT.mono, fontSize: 29, color: C.paper, whiteSpace: 'pre'}}>
                {l}
              </div>
            );
          })}
        </div>
        {file.generated ? (
          <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, opacity: fold, fontFamily: FONT.display}}>
            <div
              style={{
                fontSize: 36,
                fontWeight: 700,
                color: CONCEPT.dotnet.main,
                padding: '0 18px',
                borderRadius: 12,
                background: hexA(CONCEPT.dotnet.main, 0.4 * press),
                transform: `scale(${1 - 0.1 * press})`,
              }}
            >
              Load diff
            </div>
            <div style={{fontSize: 27, color: C.muted}}>Some generated files are not rendered by default.</div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

/** Frame-0 payoff: hook, the two copyable lines, their proof and what the PR then looks like. */
const Payoff: React.FC<{exit: number}> = ({exit}) => {
  const frame = useCurrentFrame();
  const out = 1 - ramp(frame, exit, 10);
  return (
    <>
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
          lineHeight: 1.1,
          color: C.paper,
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
          opacity: out,
        }}
      >
        Hide generated files
        <br />
        <span style={{color: CONCEPT.csharp.main}}>in your PR diff</span>
      </div>
      <Editor
        rect={{x: 40, y: 410, w: 1000, h: 480}}
        enter={-60}
        exit={exit}
        filename=".gitattributes"
        lang="GIT"
        command={COMMAND}
        lines={RULES.map((t) => ({tokens: attr(t)}))}
        fontSize={40}
        lineHeight={56}
        rows={2}
        {...TERM}
        runs={[{at: -40, output: OUTPUT}]}
      />
      <div style={{position: 'absolute', left: 40, width: 1000, top: 916, opacity: out}}>
        <FileBox file={API} fold={1} />
      </div>
    </>
  );
};

/** The PR view: diffs start open, collapse on "GitHub", and one is loaded again. */
const PrView: React.FC<{enter: number; fold: number; load: number; exit: number}> = ({enter, fold, load, exit}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < enter) return null;
  const a = pop(frame, enter, fps, 16, 140);
  const folded = ramp(frame, fold, 14);
  const click = load + 8;
  const press = Math.sin(ramp(frame, load, 12) * Math.PI);
  return (
    <div
      style={{
        position: 'absolute',
        left: 40,
        width: 1000,
        top: 270,
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        opacity: Math.min(1, a) * (1 - ramp(frame, exit, 8)),
        transform: `translateY(${(1 - a) * 60}px)`,
      }}
    >
      <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: 40, color: C.paper}}>
        Files changed <span style={{color: C.muted, fontWeight: 500, fontSize: 28}}>(simplified view)</span>
      </div>
      <FileBox file={SNAP} fold={folded} />
      <FileBox file={CART} fold={0} />
      <FileBox file={API} fold={folded * (1 - ramp(frame, click, 12))} press={press} />
    </div>
  );
};

/** Takeaway: what to fold and what to read. */
const RoleCard: React.FC<{y: number; at: number; exit: number; who: string; does: string; color: string}> = (p) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < p.at) return null;
  const a = pop(frame, p.at, fps, 12, 140);
  return (
    <div
      style={{
        position: 'absolute',
        left: 90,
        top: p.y,
        width: 900,
        height: 220,
        boxSizing: 'border-box',
        padding: '0 46px',
        borderRadius: 34,
        background: `linear-gradient(${hexA(p.color, 0.14)}, ${hexA(p.color, 0.14)}), ${C.inkRaised}`,
        border: `3px solid ${p.color}`,
        transform: `scale(${a})`,
        opacity: Math.min(1, a * 1.5) * (1 - ramp(frame, p.exit, 8)),
        fontFamily: FONT.display,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div style={{fontSize: 70, fontWeight: 800, color: p.color}}>{p.who}</div>
      <div style={{fontSize: 52, fontWeight: 700, color: C.paper}}>{p.does}</div>
    </div>
  );
};

export const SmallprDay04: React.FC = () => {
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

  const view = c('viewW') - 6;
  const run = c('runW') + 8;
  const rules: EdLine[] = RULES.map((t, i) => ({tokens: attr(t), typeAt: [c('markW') - 6, c('snapW') - 6][i], speed: 0.9}));
  const highlights: EdHighlight[] = [
    {at: c('markW') + 26, until: c('snapW'), spans: [{row: 0, from: 0, to: 10}], tone: 'csharp'},
    {at: c('snapW') + 26, until: run, spans: [{row: 1, from: 0, to: 6}], tone: 'api'},
    {at: c('pushW'), until: view, spans: [{row: 0, from: 0, to: 30, rowEnd: 1}], tone: 'csharp'},
  ];
  const lineAt = OUTPUT.split('\n').map((_, i) => run + 14 + i * 4);

  const direction: Direction = {
    gestures: [
      {at: 0, pose: 'explain'},
      {at: 'markW', pose: {point: [400, 420]}},
      {at: 'snapW', pose: {point: [300, 480]}},
      {at: 'runW', pose: {point: [500, 740]}},
      {at: 'setW', pose: 'explain'},
      {at: 'viewW', pose: {point: [540, 500]}},
      {at: 'loadW', pose: {point: [540, 820]}},
      {at: recap.from, pose: 'explain'},
      {at: outro.from, pose: 'explain'},
      {at: 'end', pose: 'wave'},
    ],
    smile: [
      {at: 0, v: 0.3},
      {at: 'foldW', v: 0.9},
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

      <Within from={code.from} to={view + 8}>
        <Editor
          rect={{x: 40, y: 320, w: 1000, h: 494}}
          enter={code.from}
          exit={view - 6}
          filename=".gitattributes"
          lang="GIT"
          command={COMMAND}
          lines={rules}
          fontSize={40}
          lineHeight={62}
          rows={2}
          {...TERM}
          highlights={highlights}
          runs={[{at: run, output: OUTPUT, lineAt}]}
        />
        <div style={{opacity: 1 - ramp(frame, view - 8, 8)}}>
          <Tag x={540} y={900} at={c('markW')} exit={c('snapW') - 4} text="generated code folder" color={CONCEPT.csharp.main} size={50} />
          <Tag x={540} y={900} at={c('snapW')} exit={run - 4} text="test snapshot files" color={CONCEPT.api.main} size={50} />
          <Tag x={540} y={900} at={c('setW')} exit={c('realW') - 4} text="set = marked generated" color={CONCEPT.csharp.main} size={50} />
          <Tag x={540} y={900} at={c('realW')} exit={c('pushW') - 4} text="cart.ts stays visible" color={CONCEPT.api.main} size={50} />
          <Tag x={540} y={900} at={c('pushW')} text="commit + push it" color={CONCEPT.csharp.main} size={50} />
        </div>
      </Within>

      <Within from={view} to={code.to + 6}>
        <PrView enter={view} fold={c('foldW')} load={c('loadW')} exit={code.to - 8} />
      </Within>

      <Within from={recap.from} to={recap.to + 4}>
        <RoleCard y={420} at={c('tkW') - 4} exit={recap.to - 8} who="Noise" does="collapse it" color={CONCEPT.api.main} />
        <RoleCard y={690} at={c('youW') - 4} exit={recap.to - 8} who="Code" does="review it ✓" color={CONCEPT.csharp.main} />
      </Within>

      <Within from={outro.from} to={outro.to + 1}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-40px) scale(0.82)', transformOrigin: '50% 0'}}>
          <EndCard day={4} nextDay={5} nextTitle="PR Size Limit" doneAt={c('end') - 40} nextAt={c('plug')} glowAt={c('plug') + 4} compact />
        </div>
        <Tag x={540} y={530} at={c('qW')} text="Read or skip?" color={CONCEPT.csharp.main} size={66} />
      </Within>

      <SeriesBadge />
      <Captions />

      {[code.from - 4, view - 4, recap.from - 6, outro.from - 6].map((f) => (
        <Sfx key={`w${f}`} at={f} name="whoosh" volume={0.3} />
      ))}
      {['foldW', 'tkW', 'youW', 'plug'].map((key) => (
        <Sfx key={key} at={c(key)} name="pop" volume={0.22} />
      ))}
      {editorKeyFrames(rules)
        .filter((_, i) => i % 3 === 0)
        .map((f) => (
          <Sfx key={`k${f}`} at={f} name="key1" volume={0.18} />
        ))}
      <Sfx at={run} name="key1" volume={0.35} />
      <Sfx at={c('loadW') + 8} name="key1" volume={0.35} />
      <Sfx at={c('end')} name="chime" volume={0.32} />
    </ShotProvider>
  );
};
