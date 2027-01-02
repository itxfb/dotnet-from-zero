import React from 'react';
import {LessonFrame} from '../components/LessonFrame';
import {Timeline} from '../engine/timeline';
import {Day01} from './day01/Day01';
import day01Timeline from './day01/timeline.json';
import {Day02} from './day02/Day02';
import day02Timeline from './day02/timeline.json';
import {Day03} from './day03/Day03';
import day03Timeline from './day03/timeline.json';
import {Day04} from './day04/Day04';
import day04Timeline from './day04/timeline.json';
import {Day05} from './day05/Day05';
import day05Timeline from './day05/timeline.json';
import {Day06} from './day06/Day06';
import day06Timeline from './day06/timeline.json';
import {Day07} from './day07/Day07';
import day07Timeline from './day07/timeline.json';
import {Day08} from './day08/Day08';
import day08Timeline from './day08/timeline.json';
import {Day09} from './day09/Day09';
import day09Timeline from './day09/timeline.json';
import {Day10} from './day10/Day10';
import day10Timeline from './day10/timeline.json';
import {AitoolsDay01} from './aitools-day01/AitoolsDay01';
import aitoolsDay01Timeline from './aitools-day01/timeline.json';
import {AitoolsDay02} from './aitools-day02/AitoolsDay02';
import aitoolsDay02Timeline from './aitools-day02/timeline.json';
import {AitoolsDay03} from './aitools-day03/AitoolsDay03';
import aitoolsDay03Timeline from './aitools-day03/timeline.json';
import {AitoolsDay04} from './aitools-day04/AitoolsDay04';
import aitoolsDay04Timeline from './aitools-day04/timeline.json';
import {AitoolsDay05} from './aitools-day05/AitoolsDay05';
import aitoolsDay05Timeline from './aitools-day05/timeline.json';
import {AitoolsDay06} from './aitools-day06/AitoolsDay06';
import aitoolsDay06Timeline from './aitools-day06/timeline.json';
import {AitoolsDay07} from './aitools-day07/AitoolsDay07';
import aitoolsDay07Timeline from './aitools-day07/timeline.json';
import {AitoolsDay08} from './aitools-day08/AitoolsDay08';
import aitoolsDay08Timeline from './aitools-day08/timeline.json';
import {AitoolsDay09} from './aitools-day09/AitoolsDay09';
import aitoolsDay09Timeline from './aitools-day09/timeline.json';
import {AitoolsDay10} from './aitools-day10/AitoolsDay10';
import aitoolsDay10Timeline from './aitools-day10/timeline.json';
import {TokensDay01} from './tokens-day01/TokensDay01';
import tokensDay01Timeline from './tokens-day01/timeline.json';
import {TokensDay02} from './tokens-day02/TokensDay02';
import tokensDay02Timeline from './tokens-day02/timeline.json';
import {TokensDay03} from './tokens-day03/TokensDay03';
import tokensDay03Timeline from './tokens-day03/timeline.json';
import {TokensDay04} from './tokens-day04/TokensDay04';
import tokensDay04Timeline from './tokens-day04/timeline.json';
import {TokensDay05} from './tokens-day05/TokensDay05';
import tokensDay05Timeline from './tokens-day05/timeline.json';
import {TokensDay06} from './tokens-day06/TokensDay06';
import tokensDay06Timeline from './tokens-day06/timeline.json';
import {TokensDay07} from './tokens-day07/TokensDay07';
import tokensDay07Timeline from './tokens-day07/timeline.json';
import {TokensDay08} from './tokens-day08/TokensDay08';
import tokensDay08Timeline from './tokens-day08/timeline.json';
import {TokensDay09} from './tokens-day09/TokensDay09';
import tokensDay09Timeline from './tokens-day09/timeline.json';
import {TokensDay10} from './tokens-day10/TokensDay10';
import tokensDay10Timeline from './tokens-day10/timeline.json';
import {SafeagentsDay01} from './safeagents-day01/SafeagentsDay01';
import safeagentsDay01Timeline from './safeagents-day01/timeline.json';
import {SafeagentsDay02} from './safeagents-day02/SafeagentsDay02';
import safeagentsDay02Timeline from './safeagents-day02/timeline.json';
import {SafeagentsDay03} from './safeagents-day03/SafeagentsDay03';
import safeagentsDay03Timeline from './safeagents-day03/timeline.json';
import {SafeagentsDay04} from './safeagents-day04/SafeagentsDay04';
import safeagentsDay04Timeline from './safeagents-day04/timeline.json';
import {SafeagentsDay05} from './safeagents-day05/SafeagentsDay05';
import safeagentsDay05Timeline from './safeagents-day05/timeline.json';
import {SafeagentsDay06} from './safeagents-day06/SafeagentsDay06';
import safeagentsDay06Timeline from './safeagents-day06/timeline.json';
import {SafeagentsDay07} from './safeagents-day07/SafeagentsDay07';
import safeagentsDay07Timeline from './safeagents-day07/timeline.json';
import {SafeagentsDay08} from './safeagents-day08/SafeagentsDay08';
import safeagentsDay08Timeline from './safeagents-day08/timeline.json';
import {SafeagentsDay09} from './safeagents-day09/SafeagentsDay09';
import safeagentsDay09Timeline from './safeagents-day09/timeline.json';
import {SafeagentsDay10} from './safeagents-day10/SafeagentsDay10';
import safeagentsDay10Timeline from './safeagents-day10/timeline.json';
import {SpecaiDay01} from './specai-day01/SpecaiDay01';
import specaiDay01Timeline from './specai-day01/timeline.json';
import {SpecaiDay02} from './specai-day02/SpecaiDay02';
import specaiDay02Timeline from './specai-day02/timeline.json';
import {SpecaiDay03} from './specai-day03/SpecaiDay03';
import specaiDay03Timeline from './specai-day03/timeline.json';
import {SpecaiDay04} from './specai-day04/SpecaiDay04';
import specaiDay04Timeline from './specai-day04/timeline.json';
import {SpecaiDay05} from './specai-day05/SpecaiDay05';
import specaiDay05Timeline from './specai-day05/timeline.json';
import {SpecaiDay06} from './specai-day06/SpecaiDay06';
import specaiDay06Timeline from './specai-day06/timeline.json';
import {SpecaiDay07} from './specai-day07/SpecaiDay07';
import specaiDay07Timeline from './specai-day07/timeline.json';
import {SpecaiDay08} from './specai-day08/SpecaiDay08';
import specaiDay08Timeline from './specai-day08/timeline.json';
import {SpecaiDay09} from './specai-day09/SpecaiDay09';
import specaiDay09Timeline from './specai-day09/timeline.json';
import {AidebugDay01} from './aidebug-day01/AidebugDay01';
import aidebugDay01Timeline from './aidebug-day01/timeline.json';
import {AidebugDay02} from './aidebug-day02/AidebugDay02';
import aidebugDay02Timeline from './aidebug-day02/timeline.json';
import {AidebugDay03} from './aidebug-day03/AidebugDay03';
import aidebugDay03Timeline from './aidebug-day03/timeline.json';
import {AidebugDay04} from './aidebug-day04/AidebugDay04';
import aidebugDay04Timeline from './aidebug-day04/timeline.json';
import {AidebugDay05} from './aidebug-day05/AidebugDay05';
import aidebugDay05Timeline from './aidebug-day05/timeline.json';
import {AidebugDay06} from './aidebug-day06/AidebugDay06';
import aidebugDay06Timeline from './aidebug-day06/timeline.json';
import {AidebugDay07} from './aidebug-day07/AidebugDay07';
import aidebugDay07Timeline from './aidebug-day07/timeline.json';
import {AidebugDay08} from './aidebug-day08/AidebugDay08';
import aidebugDay08Timeline from './aidebug-day08/timeline.json';
import {AidebugDay09} from './aidebug-day09/AidebugDay09';
import aidebugDay09Timeline from './aidebug-day09/timeline.json';
import {AidebugDay10} from './aidebug-day10/AidebugDay10';
import aidebugDay10Timeline from './aidebug-day10/timeline.json';
import {AiappsDay01} from './aiapps-day01/AiappsDay01';
import aiappsDay01Timeline from './aiapps-day01/timeline.json';
import {AiappsDay02} from './aiapps-day02/AiappsDay02';
import aiappsDay02Timeline from './aiapps-day02/timeline.json';
import {AiappsDay03} from './aiapps-day03/AiappsDay03';
import aiappsDay03Timeline from './aiapps-day03/timeline.json';
import {AiappsDay04} from './aiapps-day04/AiappsDay04';
import aiappsDay04Timeline from './aiapps-day04/timeline.json';
import {AiappsDay05} from './aiapps-day05/AiappsDay05';
import aiappsDay05Timeline from './aiapps-day05/timeline.json';
import {AiappsDay06} from './aiapps-day06/AiappsDay06';
import aiappsDay06Timeline from './aiapps-day06/timeline.json';
import {AiappsDay07} from './aiapps-day07/AiappsDay07';
import aiappsDay07Timeline from './aiapps-day07/timeline.json';
import {AiappsDay08} from './aiapps-day08/AiappsDay08';
import aiappsDay08Timeline from './aiapps-day08/timeline.json';
import {AiappsDay09} from './aiapps-day09/AiappsDay09';
import aiappsDay09Timeline from './aiapps-day09/timeline.json';
import {AiappsDay10} from './aiapps-day10/AiappsDay10';
import aiappsDay10Timeline from './aiapps-day10/timeline.json';
import {LocalaiDay01} from './localai-day01/LocalaiDay01';
import localaiDay01Timeline from './localai-day01/timeline.json';
import {LocalaiDay02} from './localai-day02/LocalaiDay02';
import localaiDay02Timeline from './localai-day02/timeline.json';
import {LocalaiDay03} from './localai-day03/LocalaiDay03';
import localaiDay03Timeline from './localai-day03/timeline.json';
import {LocalaiDay04} from './localai-day04/LocalaiDay04';
import localaiDay04Timeline from './localai-day04/timeline.json';
import {LocalaiDay05} from './localai-day05/LocalaiDay05';
import localaiDay05Timeline from './localai-day05/timeline.json';
import {LocalaiDay06} from './localai-day06/LocalaiDay06';
import localaiDay06Timeline from './localai-day06/timeline.json';
import {LocalaiDay07} from './localai-day07/LocalaiDay07';
import localaiDay07Timeline from './localai-day07/timeline.json';
import {LocalaiDay08} from './localai-day08/LocalaiDay08';
import localaiDay08Timeline from './localai-day08/timeline.json';
import {LocalaiDay09} from './localai-day09/LocalaiDay09';
import localaiDay09Timeline from './localai-day09/timeline.json';
import {LocalaiDay10} from './localai-day10/LocalaiDay10';
import localaiDay10Timeline from './localai-day10/timeline.json';
import {CoderagDay01} from './coderag-day01/CoderagDay01';
import coderagDay01Timeline from './coderag-day01/timeline.json';
import {CoderagDay02} from './coderag-day02/CoderagDay02';
import coderagDay02Timeline from './coderag-day02/timeline.json';
import {CoderagDay03} from './coderag-day03/CoderagDay03';
import coderagDay03Timeline from './coderag-day03/timeline.json';
import {CoderagDay04} from './coderag-day04/CoderagDay04';
import coderagDay04Timeline from './coderag-day04/timeline.json';
import {CoderagDay05} from './coderag-day05/CoderagDay05';
import coderagDay05Timeline from './coderag-day05/timeline.json';
import {CoderagDay06} from './coderag-day06/CoderagDay06';
import coderagDay06Timeline from './coderag-day06/timeline.json';
import {CoderagDay07} from './coderag-day07/CoderagDay07';
import coderagDay07Timeline from './coderag-day07/timeline.json';
import {CoderagDay08} from './coderag-day08/CoderagDay08';
import coderagDay08Timeline from './coderag-day08/timeline.json';
import {CoderagDay09} from './coderag-day09/CoderagDay09';
import coderagDay09Timeline from './coderag-day09/timeline.json';
import {CoderagDay10} from './coderag-day10/CoderagDay10';
import coderagDay10Timeline from './coderag-day10/timeline.json';
import {BrowsertestDay01} from './browsertest-day01/BrowsertestDay01';
import browsertestDay01Timeline from './browsertest-day01/timeline.json';
import {BrowsertestDay02} from './browsertest-day02/BrowsertestDay02';
import browsertestDay02Timeline from './browsertest-day02/timeline.json';
import {BrowsertestDay03} from './browsertest-day03/BrowsertestDay03';
import browsertestDay03Timeline from './browsertest-day03/timeline.json';
import {BrowsertestDay04} from './browsertest-day04/BrowsertestDay04';
import browsertestDay04Timeline from './browsertest-day04/timeline.json';
import {BrowsertestDay05} from './browsertest-day05/BrowsertestDay05';
import browsertestDay05Timeline from './browsertest-day05/timeline.json';
import {BrowsertestDay06} from './browsertest-day06/BrowsertestDay06';
import browsertestDay06Timeline from './browsertest-day06/timeline.json';
import {BrowsertestDay07} from './browsertest-day07/BrowsertestDay07';
import browsertestDay07Timeline from './browsertest-day07/timeline.json';
import {BrowsertestDay08} from './browsertest-day08/BrowsertestDay08';
import browsertestDay08Timeline from './browsertest-day08/timeline.json';
import {BrowsertestDay09} from './browsertest-day09/BrowsertestDay09';
import browsertestDay09Timeline from './browsertest-day09/timeline.json';
import {BrowsertestDay10} from './browsertest-day10/BrowsertestDay10';
import browsertestDay10Timeline from './browsertest-day10/timeline.json';
import {RefactorDay01} from './refactor-day01/RefactorDay01';
import refactorDay01Timeline from './refactor-day01/timeline.json';
import {RefactorDay02} from './refactor-day02/RefactorDay02';
import refactorDay02Timeline from './refactor-day02/timeline.json';
import {RefactorDay03} from './refactor-day03/RefactorDay03';
import refactorDay03Timeline from './refactor-day03/timeline.json';
import {RefactorDay04} from './refactor-day04/RefactorDay04';
import refactorDay04Timeline from './refactor-day04/timeline.json';
import {RefactorDay05} from './refactor-day05/RefactorDay05';
import refactorDay05Timeline from './refactor-day05/timeline.json';
import {RefactorDay06} from './refactor-day06/RefactorDay06';
import refactorDay06Timeline from './refactor-day06/timeline.json';
import {RefactorDay07} from './refactor-day07/RefactorDay07';
import refactorDay07Timeline from './refactor-day07/timeline.json';
import {RefactorDay08} from './refactor-day08/RefactorDay08';
import refactorDay08Timeline from './refactor-day08/timeline.json';
import {RefactorDay09} from './refactor-day09/RefactorDay09';
import refactorDay09Timeline from './refactor-day09/timeline.json';
import {RefactorDay10} from './refactor-day10/RefactorDay10';
import refactorDay10Timeline from './refactor-day10/timeline.json';
import {HarnessDay01} from './harness-day01/HarnessDay01';
import harnessDay01Timeline from './harness-day01/timeline.json';
import {HarnessDay02} from './harness-day02/HarnessDay02';
import harnessDay02Timeline from './harness-day02/timeline.json';
import {HarnessDay03} from './harness-day03/HarnessDay03';
import harnessDay03Timeline from './harness-day03/timeline.json';
import {HarnessDay04} from './harness-day04/HarnessDay04';
import harnessDay04Timeline from './harness-day04/timeline.json';
import {HarnessDay05} from './harness-day05/HarnessDay05';
import harnessDay05Timeline from './harness-day05/timeline.json';
import {HarnessDay06} from './harness-day06/HarnessDay06';
import harnessDay06Timeline from './harness-day06/timeline.json';
import {HarnessDay07} from './harness-day07/HarnessDay07';
import harnessDay07Timeline from './harness-day07/timeline.json';
import {HarnessDay08} from './harness-day08/HarnessDay08';
import harnessDay08Timeline from './harness-day08/timeline.json';
import {HarnessDay09} from './harness-day09/HarnessDay09';
import harnessDay09Timeline from './harness-day09/timeline.json';
import {HarnessDay10} from './harness-day10/HarnessDay10';
import harnessDay10Timeline from './harness-day10/timeline.json';
import {SpecaiDay10} from './specai-day10/SpecaiDay10';
import specaiDay10Timeline from './specai-day10/timeline.json';
import {SkillsDay01} from './skills-day01/SkillsDay01';
import skillsDay01Timeline from './skills-day01/timeline.json';
import {SkillsDay02} from './skills-day02/SkillsDay02';
import skillsDay02Timeline from './skills-day02/timeline.json';
import {SkillsDay03} from './skills-day03/SkillsDay03';
import skillsDay03Timeline from './skills-day03/timeline.json';
import {SkillsDay04} from './skills-day04/SkillsDay04';
import skillsDay04Timeline from './skills-day04/timeline.json';
import {SkillsDay05} from './skills-day05/SkillsDay05';
import skillsDay05Timeline from './skills-day05/timeline.json';
import {SkillsDay06} from './skills-day06/SkillsDay06';
import skillsDay06Timeline from './skills-day06/timeline.json';
import {SkillsDay07} from './skills-day07/SkillsDay07';
import skillsDay07Timeline from './skills-day07/timeline.json';
import {SkillsDay08} from './skills-day08/SkillsDay08';
import skillsDay08Timeline from './skills-day08/timeline.json';
import {SkillsDay09} from './skills-day09/SkillsDay09';
import skillsDay09Timeline from './skills-day09/timeline.json';
import {SkillsDay10} from './skills-day10/SkillsDay10';
import skillsDay10Timeline from './skills-day10/timeline.json';
import {SmallprDay01} from './smallpr-day01/SmallprDay01';
import smallprDay01Timeline from './smallpr-day01/timeline.json';
import {SmallprDay02} from './smallpr-day02/SmallprDay02';
import smallprDay02Timeline from './smallpr-day02/timeline.json';
import {SmallprDay03} from './smallpr-day03/SmallprDay03';
import smallprDay03Timeline from './smallpr-day03/timeline.json';
import {SmallprDay04} from './smallpr-day04/SmallprDay04';
import smallprDay04Timeline from './smallpr-day04/timeline.json';
import {SmallprDay05} from './smallpr-day05/SmallprDay05';
import smallprDay05Timeline from './smallpr-day05/timeline.json';
import {SmallprDay06} from './smallpr-day06/SmallprDay06';
import smallprDay06Timeline from './smallpr-day06/timeline.json';
import {SmallprDay07} from './smallpr-day07/SmallprDay07';
import smallprDay07Timeline from './smallpr-day07/timeline.json';
import {SmallprDay08} from './smallpr-day08/SmallprDay08';
import smallprDay08Timeline from './smallpr-day08/timeline.json';
import {SmallprDay09} from './smallpr-day09/SmallprDay09';
import smallprDay09Timeline from './smallpr-day09/timeline.json';
import {SmallprDay10} from './smallpr-day10/SmallprDay10';
import smallprDay10Timeline from './smallpr-day10/timeline.json';
import {OvernightDay01} from './overnight-day01/OvernightDay01';
import overnightDay01Timeline from './overnight-day01/timeline.json';
import {OvernightDay02} from './overnight-day02/OvernightDay02';
import overnightDay02Timeline from './overnight-day02/timeline.json';
import {OvernightDay03} from './overnight-day03/OvernightDay03';
import overnightDay03Timeline from './overnight-day03/timeline.json';

/**
 * Lesson registry. To add a lesson: create src/lessons/dayNN/{script.json, DayNN.tsx},
 * run `python3 tools/build_audio.py dayNN` once (creates timeline.json), then add a line here.
 */
type Lesson = {id: string; timeline: Timeline; Story: React.FC};

const lesson = (id: string, timeline: unknown, Story: React.FC): Lesson => ({id, timeline: timeline as Timeline, Story});

export const LESSONS: Lesson[] = [
  lesson('day01', day01Timeline, Day01),
  lesson('day02', day02Timeline, Day02),
  lesson('day03', day03Timeline, Day03),
  lesson('day04', day04Timeline, Day04),
  lesson('day05', day05Timeline, Day05),
  lesson('day06', day06Timeline, Day06),
  lesson('day07', day07Timeline, Day07),
  lesson('day08', day08Timeline, Day08),
  lesson('day09', day09Timeline, Day09),
  lesson('day10', day10Timeline, Day10),
  lesson('aitools-day01', aitoolsDay01Timeline, AitoolsDay01),
  lesson('aitools-day02', aitoolsDay02Timeline, AitoolsDay02),
  lesson('aitools-day03', aitoolsDay03Timeline, AitoolsDay03),
  lesson('aitools-day04', aitoolsDay04Timeline, AitoolsDay04),
  lesson('aitools-day05', aitoolsDay05Timeline, AitoolsDay05),
  lesson('aitools-day06', aitoolsDay06Timeline, AitoolsDay06),
  lesson('aitools-day07', aitoolsDay07Timeline, AitoolsDay07),
  lesson('aitools-day08', aitoolsDay08Timeline, AitoolsDay08),
  lesson('aitools-day09', aitoolsDay09Timeline, AitoolsDay09),
  lesson('aitools-day10', aitoolsDay10Timeline, AitoolsDay10),
  lesson('tokens-day01', tokensDay01Timeline, TokensDay01),
  lesson('tokens-day02', tokensDay02Timeline, TokensDay02),
  lesson('tokens-day03', tokensDay03Timeline, TokensDay03),
  lesson('tokens-day04', tokensDay04Timeline, TokensDay04),
  lesson('tokens-day05', tokensDay05Timeline, TokensDay05),
  lesson('tokens-day06', tokensDay06Timeline, TokensDay06),
  lesson('tokens-day07', tokensDay07Timeline, TokensDay07),
  lesson('tokens-day08', tokensDay08Timeline, TokensDay08),
  lesson('tokens-day09', tokensDay09Timeline, TokensDay09),
  lesson('tokens-day10', tokensDay10Timeline, TokensDay10),
  lesson('safeagents-day01', safeagentsDay01Timeline, SafeagentsDay01),
  lesson('safeagents-day02', safeagentsDay02Timeline, SafeagentsDay02),
  lesson('safeagents-day03', safeagentsDay03Timeline, SafeagentsDay03),
  lesson('safeagents-day04', safeagentsDay04Timeline, SafeagentsDay04),
  lesson('safeagents-day05', safeagentsDay05Timeline, SafeagentsDay05),
  lesson('safeagents-day06', safeagentsDay06Timeline, SafeagentsDay06),
  lesson('safeagents-day07', safeagentsDay07Timeline, SafeagentsDay07),
  lesson('safeagents-day08', safeagentsDay08Timeline, SafeagentsDay08),
  lesson('safeagents-day09', safeagentsDay09Timeline, SafeagentsDay09),
  lesson('safeagents-day10', safeagentsDay10Timeline, SafeagentsDay10),
  lesson('specai-day01', specaiDay01Timeline, SpecaiDay01),
  lesson('specai-day02', specaiDay02Timeline, SpecaiDay02),
  lesson('specai-day03', specaiDay03Timeline, SpecaiDay03),
  lesson('specai-day04', specaiDay04Timeline, SpecaiDay04),
  lesson('specai-day05', specaiDay05Timeline, SpecaiDay05),
  lesson('specai-day06', specaiDay06Timeline, SpecaiDay06),
  lesson('specai-day07', specaiDay07Timeline, SpecaiDay07),
  lesson('specai-day08', specaiDay08Timeline, SpecaiDay08),
  lesson('specai-day09', specaiDay09Timeline, SpecaiDay09),
  lesson('specai-day10', specaiDay10Timeline, SpecaiDay10),
  lesson('aidebug-day01', aidebugDay01Timeline, AidebugDay01),
  lesson('aidebug-day02', aidebugDay02Timeline, AidebugDay02),
  lesson('aidebug-day03', aidebugDay03Timeline, AidebugDay03),
  lesson('aidebug-day04', aidebugDay04Timeline, AidebugDay04),
  lesson('aidebug-day05', aidebugDay05Timeline, AidebugDay05),
  lesson('aidebug-day06', aidebugDay06Timeline, AidebugDay06),
  lesson('aidebug-day07', aidebugDay07Timeline, AidebugDay07),
  lesson('aidebug-day08', aidebugDay08Timeline, AidebugDay08),
  lesson('aidebug-day09', aidebugDay09Timeline, AidebugDay09),
  lesson('aidebug-day10', aidebugDay10Timeline, AidebugDay10),
  lesson('harness-day01', harnessDay01Timeline, HarnessDay01),
  lesson('harness-day02', harnessDay02Timeline, HarnessDay02),
  lesson('harness-day03', harnessDay03Timeline, HarnessDay03),
  lesson('harness-day04', harnessDay04Timeline, HarnessDay04),
  lesson('harness-day05', harnessDay05Timeline, HarnessDay05),
  lesson('harness-day06', harnessDay06Timeline, HarnessDay06),
  lesson('harness-day07', harnessDay07Timeline, HarnessDay07),
  lesson('harness-day08', harnessDay08Timeline, HarnessDay08),
  lesson('harness-day09', harnessDay09Timeline, HarnessDay09),
  lesson('harness-day10', harnessDay10Timeline, HarnessDay10),
  lesson('aiapps-day01', aiappsDay01Timeline, AiappsDay01),
  lesson('aiapps-day02', aiappsDay02Timeline, AiappsDay02),
  lesson('aiapps-day03', aiappsDay03Timeline, AiappsDay03),
  lesson('aiapps-day04', aiappsDay04Timeline, AiappsDay04),
  lesson('aiapps-day05', aiappsDay05Timeline, AiappsDay05),
  lesson('aiapps-day06', aiappsDay06Timeline, AiappsDay06),
  lesson('aiapps-day07', aiappsDay07Timeline, AiappsDay07),
  lesson('aiapps-day08', aiappsDay08Timeline, AiappsDay08),
  lesson('aiapps-day09', aiappsDay09Timeline, AiappsDay09),
  lesson('aiapps-day10', aiappsDay10Timeline, AiappsDay10),
  lesson('localai-day01', localaiDay01Timeline, LocalaiDay01),
  lesson('localai-day02', localaiDay02Timeline, LocalaiDay02),
  lesson('localai-day03', localaiDay03Timeline, LocalaiDay03),
  lesson('localai-day04', localaiDay04Timeline, LocalaiDay04),
  lesson('localai-day05', localaiDay05Timeline, LocalaiDay05),
  lesson('localai-day06', localaiDay06Timeline, LocalaiDay06),
  lesson('localai-day07', localaiDay07Timeline, LocalaiDay07),
  lesson('localai-day08', localaiDay08Timeline, LocalaiDay08),
  lesson('localai-day09', localaiDay09Timeline, LocalaiDay09),
  lesson('localai-day10', localaiDay10Timeline, LocalaiDay10),
  lesson('coderag-day01', coderagDay01Timeline, CoderagDay01),
  lesson('coderag-day02', coderagDay02Timeline, CoderagDay02),
  lesson('coderag-day03', coderagDay03Timeline, CoderagDay03),
  lesson('coderag-day04', coderagDay04Timeline, CoderagDay04),
  lesson('coderag-day05', coderagDay05Timeline, CoderagDay05),
  lesson('coderag-day06', coderagDay06Timeline, CoderagDay06),
  lesson('coderag-day07', coderagDay07Timeline, CoderagDay07),
  lesson('coderag-day08', coderagDay08Timeline, CoderagDay08),
  lesson('coderag-day09', coderagDay09Timeline, CoderagDay09),
  lesson('coderag-day10', coderagDay10Timeline, CoderagDay10),
  lesson('browsertest-day01', browsertestDay01Timeline, BrowsertestDay01),
  lesson('browsertest-day02', browsertestDay02Timeline, BrowsertestDay02),
  lesson('browsertest-day03', browsertestDay03Timeline, BrowsertestDay03),
  lesson('browsertest-day04', browsertestDay04Timeline, BrowsertestDay04),
  lesson('browsertest-day05', browsertestDay05Timeline, BrowsertestDay05),
  lesson('browsertest-day06', browsertestDay06Timeline, BrowsertestDay06),
  lesson('browsertest-day07', browsertestDay07Timeline, BrowsertestDay07),
  lesson('browsertest-day08', browsertestDay08Timeline, BrowsertestDay08),
  lesson('browsertest-day09', browsertestDay09Timeline, BrowsertestDay09),
  lesson('browsertest-day10', browsertestDay10Timeline, BrowsertestDay10),
  lesson('refactor-day01', refactorDay01Timeline, RefactorDay01),
  lesson('refactor-day02', refactorDay02Timeline, RefactorDay02),
  lesson('refactor-day03', refactorDay03Timeline, RefactorDay03),
  lesson('refactor-day04', refactorDay04Timeline, RefactorDay04),
  lesson('refactor-day05', refactorDay05Timeline, RefactorDay05),
  lesson('refactor-day06', refactorDay06Timeline, RefactorDay06),
  lesson('refactor-day07', refactorDay07Timeline, RefactorDay07),
  lesson('refactor-day08', refactorDay08Timeline, RefactorDay08),
  lesson('refactor-day09', refactorDay09Timeline, RefactorDay09),
  lesson('refactor-day10', refactorDay10Timeline, RefactorDay10),
  lesson('skills-day01', skillsDay01Timeline, SkillsDay01),
  lesson('skills-day02', skillsDay02Timeline, SkillsDay02),
  lesson('skills-day03', skillsDay03Timeline, SkillsDay03),
  lesson('skills-day04', skillsDay04Timeline, SkillsDay04),
  lesson('skills-day05', skillsDay05Timeline, SkillsDay05),
  lesson('skills-day06', skillsDay06Timeline, SkillsDay06),
  lesson('skills-day07', skillsDay07Timeline, SkillsDay07),
  lesson('skills-day08', skillsDay08Timeline, SkillsDay08),
  lesson('skills-day09', skillsDay09Timeline, SkillsDay09),
  lesson('skills-day10', skillsDay10Timeline, SkillsDay10),
  lesson('smallpr-day01', smallprDay01Timeline, SmallprDay01),
  lesson('smallpr-day02', smallprDay02Timeline, SmallprDay02),
  lesson('smallpr-day03', smallprDay03Timeline, SmallprDay03),
  lesson('smallpr-day04', smallprDay04Timeline, SmallprDay04),
  lesson('smallpr-day05', smallprDay05Timeline, SmallprDay05),
  lesson('smallpr-day06', smallprDay06Timeline, SmallprDay06),
  lesson('smallpr-day07', smallprDay07Timeline, SmallprDay07),
  lesson('smallpr-day08', smallprDay08Timeline, SmallprDay08),
  lesson('smallpr-day09', smallprDay09Timeline, SmallprDay09),
  lesson('smallpr-day10', smallprDay10Timeline, SmallprDay10),
  lesson('overnight-day01', overnightDay01Timeline, OvernightDay01),
  lesson('overnight-day02', overnightDay02Timeline, OvernightDay02),
  lesson('overnight-day03', overnightDay03Timeline, OvernightDay03),
];

export const lessonVideo = (l: Lesson): React.FC => {
  const Video: React.FC = () => React.createElement(LessonFrame, {timeline: l.timeline}, React.createElement(l.Story));
  return Video;
};
