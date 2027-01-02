# .NET From Zero — programmatic YouTube Shorts

Each lesson is a 1080×1920, ~60 s video rendered entirely on your machine:
**Remotion** (React → video) for the visuals, **Kokoro-82M** (local neural TTS) for the voice,
and procedurally generated music + sound effects. No avatar services, no stock assets.

## Setup (once)

```bash
npm install
python -m venv .venv                     # Python 3.10–3.13 (kokoro-onnx has no 3.14 wheels yet)
.venv/Scripts/python -m pip install -r tools/requirements.txt   # lesson.mjs uses .venv automatically
```

The first audio build downloads the Kokoro voice model (~350 MB) into `models/`.
Remotion downloads its own Chrome Headless Shell on the first render
(or set `REMOTION_BROWSER_EXECUTABLE=/path/to/chrome-headless-shell`).

## Render a lesson

```bash
npm run lesson -- day01          # voice + music + timeline, then renders out/day01.mp4
```

That runs, in order:

```bash
python3 tools/build_audio.py day01
npx remotion still src/index.ts workspace-bg public/generated/workspace.png   # only if missing
npx remotion render src/index.ts day01 out/day01.mp4
```

Other useful commands:

```bash
npm run studio                     # live preview / scrub the timeline in the browser
npm run stills -- day01 300 690    # quick PNG previews of specific frames (out/stills)
npm run lesson -- day01 --skip-audio   # re-render visuals without re-voicing
```

## How it fits together

```
src/lessons/day01/script.json   narration (exact text), pronunciations, cue words, voice, music
        │  python3 tools/build_audio.py day01
        ▼
src/lessons/day01/timeline.json   frame-accurate scenes, word timings, cues, visemes (lip-sync)
public/lessons/day01/*.wav        narration (-15 LUFS) + music ducked under the voice
        │
src/lessons/day01/Day01.tsx     storyboard: camera shots, instructor gestures, diagrams, code, SFX
        ▼  npx remotion render
out/day01.mp4
```

Reusable building blocks (`src/components`):

| Component | What it does |
|---|---|
| `instructor/Rig.tsx` | the illustrated instructor (jointed arms, 5 hand shapes, eyes, brows, mouth) |
| `instructor/Instructor.tsx` | animates him: pose blending, pointing at screen positions, phoneme lip-sync, blinks, nods on stressed syllables, gaze |
| `instructor/poses.ts` | named poses: `rest`, `explain`, `openToViewer`, `shrug`, `wave`, `calm`, `presentRight`, … |
| `Studio.tsx` | camera: backdrop + instructor, shot moves, picture-in-picture card |
| `Module.tsx` | concept "keycaps" (`Module`), `QBadge` (?), `Glyph` (+ =), `Tag` |
| `Arrow.tsx` | self-drawing arrows with flowing pulses |
| `CodeEditor.tsx` | single-line editor with typing, autocomplete, highlights, Run + terminal (Day 1) |
| `Editor.tsx` | multi-line editor (Day 2+): `cs()` C# highlighter, line-by-line typing, column/block highlights with labels, in-place edits, repeated runs, execution focus |
| `Concepts.tsx` | `VarBox` (variable = labelled box), `CodeAnatomy` (one line of code with labelled parts), `Decision` (if/else diamond with two branches) |
| `Roadmap.tsx`, `EndCard.tsx`, `FloatingChips.tsx` | learning path, "DAY n ✓ / next" card, hook buzzwords |
| `Captions.tsx`, `SeriesBadge.tsx` | synced captions (keywords coloured), series badge |

Shots (`src/engine/direction.tsx`): `hero` (big, centred), `teach` (bottom-left, diagrams above),
`code` (PiP webcam card), `outro`.

## Lessons included

| Lesson | Title | Length |
|---|---|---|
| `day01` | What is .NET? | 59.6 s |
| `day02` | C# Basics: Variables | 52.6 s |
| `day03` | if & else: Making Decisions | 46.4 s |
| `day04` | Loops: Repeat Without Copy-Paste | 54.4 s |
| `day05` | Arrays | 48.6 s |
| `day06` | foreach | 42.6 s |
| `day07` | Lists | 37.6 s |
| `day08` | Methods | 39.0 s |
| `day09` | Parameters & Return Values | 34.2 s |
| `day10` | Classes & Objects | 36.3 s |
| `aitools-day01` | What Is an AI Coding Agent? | 44.2 s |
| `aitools-day02` | Slash Commands & Skills | 43.5 s |
| `aitools-day03` | Plugins: Share Your AI Setup | 42.5 s |
| `aitools-day04` | MCP: Give AI New Tools | 43.9 s |
| `aitools-day05` | Add Your First MCP Server | 37.8 s |
| `aitools-day06` | Subagents: Delegate the Work | 37.7 s |
| `aitools-day07` | Hooks: Automate Every Step | 41.5 s |
| `aitools-day08` | Run AI Agents in CI | 44.0 s |
| `aitools-day09` | Parallel Agents with Worktrees | 42.6 s |
| `aitools-day10` | Build Your Own MCP Server | 39.5 s |
| `tokens-day01` | What Is a Token? | 37.9 s |
| `tokens-day02` | The Context Window | 39.8 s |
| `tokens-day03` | Rules Files That Save Tokens | 39.0 s |
| `tokens-day04` | Memory: Teach It Once | 41.4 s |
| `tokens-day05` | Clear & Compact Your Chat | 36.5 s |
| `tokens-day06` | Short Prompts, Short Answers | 26.1 s |
| `tokens-day07` | Point to Files, Don't Paste | 27.9 s |
| `tokens-day08` | Switch to a Cheaper Model | 29.1 s |
| `tokens-day09` | Cut Costs with Prompt Caching | 29.4 s |
| `tokens-day10` | Use Subagents to Keep Context Clean | 31.3 s |
| `safeagents-day01` | Set Allow and Deny Permission Rules | 33.3 s |
| `safeagents-day02` | Keep Secrets Out of AI Context | 32.9 s |
| `safeagents-day03` | Block Dangerous Commands with a Hook | 34.3 s |
| `safeagents-day04` | Run Your Agent in a Sandbox | 30.6 s |
| `safeagents-day05` | Review Every Diff Before You Commit | 32.0 s |
| `safeagents-day06` | Spot Prompt Injection in a Repo File | 27.7 s |
| `safeagents-day07` | Vet an MCP Server Before You Install | 27.1 s |
| `safeagents-day08` | Give Agents Least-Privilege Tokens | 27.4 s |
| `safeagents-day09` | Run Agents in a Dev Container | 26.5 s |
| `safeagents-day10` | Audit Agent Actions with Hook Logs | 27.7 s |
| `specai-day01` | Write a Spec Your Agent Can Follow | 31.8 s |
| `specai-day02` | Write an AGENTS.md in 10 Lines | 29.1 s |
| `specai-day03` | Turn a Spec into a Task Checklist | 28.9 s |
| `specai-day04` | Make AI Plan Before It Codes | 27.6 s |
| `specai-day05` | Write the Test First, Let AI Pass It | 29.2 s |
| `specai-day06` | Add Acceptance Criteria to Every Prompt | 23.7 s |
| `specai-day07` | Make AI Run Tests and Fix Failures | 28.6 s |
| `specai-day08` | Build a Mini Eval for Your Prompt | 28.9 s |
| `specai-day09` | Gate Spec Changes with a CI Eval | 31.2 s |
| `specai-day10` | Version Your Specs Like Code | 29.3 s |
| `aidebug-day01` | Paste the Stack Trace, Get the Fix | 32.5 s |
| `aidebug-day02` | Make AI Reproduce the Bug First | 34.2 s |
| `aidebug-day03` | Bisect a Regression with Git and AI | 32.3 s |
| `aidebug-day04` | Add Logging That Finds the Bug | 32.9 s |
| `aidebug-day05` | Make AI Review Every Pull Request | 29.0 s |
| `aidebug-day06` | Catch Hallucinated APIs and Packages | 27.5 s |
| `aidebug-day07` | Fix a Flaky Test with AI | 27.3 s |
| `aidebug-day08` | Debug a Failing CI Run from Logs | 25.8 s |
| `aidebug-day09` | Stop the AI Fix-Break-Fix Loop | 28.1 s |
| `aidebug-day10` | Write a Postmortem Prompt for Bugs | 25.5 s |
| `harness-day01` | Give Your Agent a One-Command Check | 23.8 s |
| `harness-day02` | Block Bad Commits with a Pre-Commit Gate | 22.8 s |
| `harness-day03` | Enforce Architecture with a Custom Lint | 24.1 s |
| `harness-day04` | Write Error Messages Agents Can Fix | 23.4 s |
| `harness-day05` | Keep a Progress File for Long Tasks | 24.5 s |
| `harness-day06` | Make the Agent Verify Its Own Work | 23.6 s |
| `harness-day07` | Record a Trace of Every Agent Run | 23.6 s |
| `harness-day08` | Cap Agent Loops with Step Limits | 23.5 s |
| `harness-day09` | Hand Off Work Between Context Windows | 24.1 s |
| `harness-day10` | Score Harness Changes on a Benchmark | 23.7 s |
| `aiapps-day01` | Call an LLM API from the Terminal | 27.6 s |
| `aiapps-day02` | Stream a Response Token by Token | 28.3 s |
| `aiapps-day03` | Get Structured JSON Every Time | 25.9 s |
| `aiapps-day04` | Give the Model a Tool to Call | 26.7 s |
| `aiapps-day05` | Handle Rate Limits with Retry Backoff | 26.6 s |
| `aiapps-day06` | Track Token Spend per Request | 26.9 s |
| `aiapps-day07` | Cache a Long Prompt to Cut Cost | 24.6 s |
| `aiapps-day08` | Build a Tool-Use Agent Loop | 27.1 s |
| `aiapps-day09` | Expose Your Tool over MCP | 26.2 s |
| `aiapps-day10` | Add Guardrails and Evals to Your App | 24.9 s |
| `localai-day01` | Run a Local Coding Model with Ollama | 22.4 s |
| `localai-day02` | Chat with Your Model from the Terminal | 22.9 s |
| `localai-day03` | Call Your Local Model with an API Request | 25.5 s |
| `localai-day04` | Pick a Model That Fits Your RAM | 27.5 s |
| `localai-day05` | Point Your Code at a Local Endpoint | 25.9 s |
| `localai-day06` | Shrink a Model with Quantization | 26.3 s |
| `localai-day07` | Set Context Length for Bigger Files | 25.8 s |
| `localai-day08` | Route Easy Tasks Local, Hard Ones Cloud | 25.7 s |
| `localai-day09` | Give a Local Model Tools via MCP | 25.8 s |
| `localai-day10` | Benchmark Local vs Cloud on Your Code | 22.6 s |
| `coderag-day01` | Embed a Sentence and Compare Meaning | 26.3 s |
| `coderag-day02` | Search Your Docs with Cosine Similarity | 26.0 s |
| `coderag-day03` | Split Code into Chunks by Function | 23.2 s |
| `coderag-day04` | Index Your Repo in a Local Vector Store | 24.4 s |
| `coderag-day05` | Answer Questions from Your Codebase | 22.7 s |
| `coderag-day06` | Add Keyword Search for Hybrid Results | 25.1 s |
| `coderag-day07` | Rerank Results to Fix Bad Matches | 23.5 s |
| `coderag-day08` | Keep Your Index Fresh on Every Commit | 22.8 s |
| `coderag-day09` | Serve Code Search to Agents over MCP | 22.4 s |
| `coderag-day10` | Score Retrieval with a Hit-Rate Eval | 21.7 s |
| `browsertest-day01` | Add Playwright MCP to Your Agent | 22.8 s |
| `browsertest-day02` | Make AI Open Your App and Click Around | 22.7 s |
| `browsertest-day03` | Have AI Write Your First E2E Test | 23.4 s |
| `browsertest-day04` | Use Stable Locators AI Won't Break | 25.3 s |
| `browsertest-day05` | Make AI Screenshot Its Own UI Bug | 26.2 s |
| `browsertest-day06` | Let AI Read Console and Network Errors | 25.7 s |
| `browsertest-day07` | Auto-Heal a Broken Test with AI | 25.8 s |
| `browsertest-day08` | Run AI-Written Tests in CI | 24.3 s |
| `browsertest-day09` | Stop Browser Agents Obeying Page Text | 28.9 s |
| `browsertest-day10` | Make AI Verify a UI Fix Before Done | 25.4 s |
| `refactor-day01` | Make AI Explain Legacy Code First | 25.2 s |
| `refactor-day02` | Lock In Old Behavior with a Test | 23.0 s |
| `refactor-day03` | Refactor One Small Step at a Time | 24.3 s |
| `refactor-day04` | Rename Across Files Safely with AI | 25.9 s |
| `refactor-day05` | Split a Giant Function with AI | 24.8 s |
| `refactor-day06` | Replace Magic Values with Constants | 25.5 s |
| `refactor-day07` | Upgrade a Dependency with an AI Fix Loop | 24.6 s |
| `refactor-day08` | Migrate a Codebase in Batches | 24.8 s |
| `refactor-day09` | Delete Dead Code with AI Evidence | 25.1 s |
| `refactor-day10` | Prove a Refactor Changed No Behavior | 31.7 s |
| `skills-day01` | Write Your First SKILL.md | 32.9 s |
| `skills-day02` | Fix a Skill That Never Triggers | 33.0 s |
| `skills-day03` | Bundle a Script Inside a Skill | 30.7 s |
| `skills-day04` | Split a Long Skill into Reference Files | 33.8 s |
| `skills-day05` | Feed Your Live Git Diff into a Skill | 33.9 s |
| `skills-day06` | Lock a Risky Skill to Manual Runs | 31.4 s |
| `skills-day07` | Audit a Downloaded Skill Before Use | 32.1 s |
| `skills-day08` | Use One Skill Across Different Agents | 33.7 s |
| `skills-day09` | Serve Skills from Your MCP Server | 30.6 s |
| `skills-day10` | Test a Skill with Evals | 33.5 s |
| `smallpr-day01` | Tell Your Agent to Keep Diffs Small | 33.6 s |
| `smallpr-day02` | Split a Big AI Diff into Small Commits | 30.5 s |
| `smallpr-day03` | Make AI Fill In Your PR Template | 34.0 s |
| `smallpr-day04` | Hide Generated Files from PR Diffs | 34.0 s |
| `smallpr-day05` | Fail Oversized PRs with a GitHub Action | 34.6 s |
| `smallpr-day06` | Ship a Big Feature as Stacked PRs | 30.2 s |
| `smallpr-day07` | Rebase a Whole PR Stack in One Command | 33.7 s |
| `smallpr-day08` | Route Risky Files to Human Reviewers | 34.8 s |
| `smallpr-day09` | Flag AI PRs That Weaken Tests | 31.3 s |
| `smallpr-day10` | Auto-Merge Only Low-Risk PRs | 33.9 s |
| `overnight-day01` | Run Your Agent Headless from a Script | 32.8 s |
| `overnight-day02` | Get JSON Results from a Headless Run | 33.8 s |
| `overnight-day03` | Get a Ping When Your Agent Finishes | 31.9 s |

## Make the next lesson (Day 4)

1. Copy the closest lesson folder, e.g. `src/lessons/day03` → `src/lessons/day04`, rename `Day03.tsx` → `Day04.tsx`
   (and the exported component to `Day04`). Delete the copied `timeline.json`.
   Day 2/3 are the best templates for code-heavy lessons (they use `Editor`).
2. Edit `script.json`: `id: "day04"`, `day: 4`, `title`, `next`, then the `scenes` → `lines`.
   - `text` is exactly what is said and shown in captions.
   - `pronounce` maps display text to how it should be spoken (".NET" → "dot net").
   - `keywords` colours terms in captions (`dotnet`, `csharp`, `aspnet`, `api`).
   - `cues` names a word/phrase inside a line, e.g. `"web": "web apps"`. The storyboard uses
     these names, so animations land exactly when the word is spoken.
   - For code read aloud, give a `say` field and set `"caption": false`.
3. Run `python3 tools/build_audio.py day04` — creates `timeline.json` and the audio, and prints
   the scene timings.
4. Edit `Day04.tsx`: keep the structure, change the content.
   - `shots`: which camera framing each scene uses.
   - `direction.gestures`: a pose name or `{point: [x, y]}` (screen pixels) at a cue.
   - Visuals: `<Module …>`, `<Arrow …>`, `<CodeEditor …>`, `<Roadmap …>`, `<EndCard …>` with
     `appear={c('cueName')}`; cue refs accept offsets like `'web+6'` or `'line:apps:end-10'`.
5. Register it in `src/lessons/index.ts`:
   `lesson('day04', day04Timeline, Day04)` (plus the two imports).
6. `npm run lesson -- day04`

## Daily automation (GitHub Actions)

`.github/workflows/daily.yml` runs at 10:00 and 20:00 Pakistan time (05/15:00 UTC) on GitHub, so no
PC needs to be on. Each run makes and uploads **one** lesson, at most 2 a day (`MAX_PER_DAY` in `tools/daily.mjs`):

1. `tools/curriculum.json` lists the series in order (.NET From Zero → AI Dev Tools → Token Saver → …).
   The next lesson is the first one not yet in `published.json`. Lesson ids are `<prefix><NN>`, e.g.
   `day07`, `aitools-day01`.
2. When the list is about to run out, Claude researches current trends in AI-assisted development
   (web search) and appends a new 10-lesson series of hands-on "do / build X" topics, so it keeps going forever.
3. Claude Code (`claude -p`) writes the lesson (at most 40 s, `MAX_SECONDS`): frame 0 shows the payoff with a
   hook line, then the demo, a takeaway, and an outro that asks a comment question. It checks stills, verifies
   commands against official docs and proves any C# output with `dotnet run`.
4. Claude also writes `youtube.json` (hook title, short description, trending hashtags, search tags, first comment).
5. It renders, uploads to YouTube as **public** with that metadata, and records the upload in `published.json`.
6. Every uploaded video is added to its series playlist (created if missing) and gets its first comment.
   Older uploads are added on the next run, so the playlists fill in by themselves.

Every Sunday at 12:00 Pakistan time (07:00 UTC) the workflow runs `compile`: each finished series that
has no long video yet is rendered, joined into one video with chapters (`<prefix>-all`), uploaded and
added to the series playlist.

The workflow then commits the new lesson back to this repo and attaches the mp4 + log to the run.
A lesson that fails its checks is not uploaded; the next run finishes it.

**Run it by hand:** Actions → *Daily lesson* → *Run workflow*, with mode `run` (make + upload today's),
`prepare` (make the next lesson without uploading), `compile` (long videos for finished series) or `check` (test the Claude login).
To change what comes next, edit `tools/curriculum.json` (add, remove or reorder series and topics).

**Secrets** (Settings → Secrets and variables → Actions): `CLAUDE_CODE_OAUTH_TOKEN` (from `claude setup-token`),
`YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN` (from `node tools/daily.mjs auth`, which saves
`.secrets/token.json` locally). The sign-in asks for `youtube.upload` and `youtube.force-ssl`, which playlists
and comments need: after changing scopes, run `auth` again and paste the new token into `YT_REFRESH_TOKEN`.

Locally the same script still works: `node tools/daily.mjs [prepare | plan | compile | upload <id> | auth]` (log: `out/daily.log`).
The consent screen's home page and privacy policy are served by GitHub Pages from `docs/`.

## Tuning

- Voice: `script.json → voice.name` (e.g. `am_puck`, `am_michael`, `am_fenrir`, `bm_george`),
  or blend: `"mix": {"am_puck": 0.7, "am_michael": 0.3}`; `speed` 0.9–1.15.
- Length: `targetSeconds` — the builder re-times pauses (and speed if needed) to land near it.
- Pauses: `timing` block (sentence / line / scene gaps); per-scene `holdAfter` for silent beats.
- Music: `music.enabled`, `bpm`, `seed` (new seed = new arrangement), `lufs`, `duckDb`.
- No TTS available? `--engine espeak` or `--engine silent` still produces a fully timed video;
  you can then record your own narration and replace `public/lessons/<id>/narration.wav`.

## Licensing notes

Remotion is free for individuals and companies with ≤ 3 employees; larger companies need a
Remotion company license. Kokoro-82M weights are Apache-2.0. Music and sound effects are
generated by this project's code. Fonts: Lexend and JetBrains Mono (SIL OFL).
