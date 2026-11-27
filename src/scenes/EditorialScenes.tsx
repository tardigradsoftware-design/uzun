/** Editorial family: magazine spread, definition card, pull quote. */
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { SceneProps, SceneShell, Kicker, displayStyle, bodyStyle, useEnter, Rule, headlineStyle } from './common';
import { useTheme } from '../design/theme';
import { useSceneTiming } from '../engine/wordContext';
import { MaskLines } from '../motion/typography/MaskLines';
import { HighlightText } from '../motion/typography/HighlightText';
import { CountUp } from '../motion/infographics/Numbers';
import { DrawIcon } from '../motion/svg/DrawIcon';
import { progress } from '../core/timing';
import { alpha } from '../design/palettes';
import { upper } from '../motion/typography/split';
import { TypeSet } from '../motion/typography/TypeSet';

export const EditorialScene: React.FC<SceneProps<{ kicker?: string; headline: string; body?: string; highlight?: Array<{ word: string; kind?: any }>; headlineEmphasis?: string[]; sideNumber?: { value: number; suffix?: string; prefix?: string; label: string; plain?: boolean; count?: boolean }; icon?: string; issue?: string }>> = ({ props }) => {
  const t = useTheme();
  const { sceneIn, at } = useSceneTiming();
  const lines = splitHeadline(props.headline, t.vertical ? 14 : 22);
  const bodyWords = (props.body ?? '').split(/\s+/);
  const highlights = (props.highlight ?? []).map((h) => ({ index: bodyWords.findIndex((w) => w.toLocaleLowerCase('tr').startsWith(h.word.toLocaleLowerCase('tr'))), at: at(h.word, sceneIn + t.f(30)), kind: h.kind ?? ({ marker: 'marker', underline: 'underline', invert: 'box', color: 'color' } as any)[t.typo.emphasis] ?? 'marker' })).filter((h) => h.index >= 0);
  const body = useEnter(sceneIn + t.f(18), { y: 24 });
  const side = useEnter(sceneIn + t.f(12), { x: 60, y: 0 });
  return (
    <SceneShell>
      <div style={{ display: 'flex', flexDirection: t.vertical ? 'column' : 'row', gap: t.u(90), alignItems: t.vertical ? 'flex-start' : 'center' }}>
        <div style={{ flex: 1.5, display: 'flex', flexDirection: 'column', gap: t.u(30) }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {props.kicker && <Kicker text={props.kicker} at={sceneIn} />}
            {props.issue && <span style={{ fontFamily: `'${t.type.mono}'`, fontSize: t.u(20), color: t.palette.muted, letterSpacing: '0.1em' }}>{props.issue}</span>}
          </div>
          <Rule at={sceneIn + t.f(2)} />
          <TypeSet text={props.headline} start={sceneIn + t.f(6)} unit="line" lineChars={t.vertical ? 14 : 22} align="left" style={displayStyle(t, lines.length > 2 ? 84 : 104)} emphasis={props.headlineEmphasis} />
          {props.body && (
            <div style={body}>
              <HighlightText text={props.body} highlights={highlights} style={{ ...bodyStyle(t, 34), color: t.palette.ink, maxWidth: t.u(1000) }} />
            </div>
          )}
        </div>
        {(props.sideNumber || props.icon) && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: t.u(20), borderLeft: t.vertical ? undefined : `2px solid ${alpha(t.palette.ink, 0.15)}`, paddingLeft: t.vertical ? 0 : t.u(60), ...side }}>
            {props.icon && <DrawIcon name={props.icon} size={t.u(150)} color={t.palette.accent} start={sceneIn + t.f(14)} strokeWidth={1.4} />}
            {props.sideNumber && (
              <>
                <div style={{ ...displayStyle(t, 160), color: t.palette.accent }}>{props.sideNumber.count === false ? `${props.sideNumber.prefix ?? ''}${props.sideNumber.value}${props.sideNumber.suffix ?? ''}` : <CountUp to={props.sideNumber.value} prefix={props.sideNumber.prefix} suffix={props.sideNumber.suffix} grouping={!props.sideNumber.plain} start={sceneIn + t.f(16)} duration={t.f(40)} />}</div>
                <div style={{ ...bodyStyle(t, 28) }}>{props.sideNumber.label}</div>
              </>
            )}
          </div>
        )}
      </div>
    </SceneShell>
  );
};

export function splitHeadline(s: string, maxChars: number): string[] {
  const words = s.split(/\s+/);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > maxChars && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

export const DefinitionScene: React.FC<SceneProps<{ term: string; phonetic?: string; category?: string; definition: string; example?: string }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { sceneIn, at } = useSceneTiming();
  const termAt = at(props.term, sceneIn + t.f(4));
  const term = useEnter(termAt, { y: 30, blur: 10 });
  const meta = useEnter(termAt + t.f(10), { y: 10 });
  const def = useEnter(termAt + t.f(18), { y: 20 });
  const ex = useEnter(termAt + t.f(30), { y: 20 });
  const bracket = progress(frame, termAt, t.f(18), 'quintOut');
  return (
    <SceneShell>
      <div style={{ display: 'flex', flexDirection: 'column', gap: t.u(26), maxWidth: t.u(1400) }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: t.u(30), ...term }}>
          <span style={{ ...displayStyle(t, 150), fontFamily: `'${t.type.serif}'` }}>{props.term}</span>
        </div>
        <div style={{ display: 'flex', gap: t.u(24), fontFamily: `'${t.type.mono}'`, fontSize: t.u(26), color: t.palette.muted, ...meta }}>
          {props.phonetic && <span>/{props.phonetic}/</span>}
          {props.category && <span style={{ color: t.palette.accent, fontStyle: 'italic' }}>{props.category}</span>}
        </div>
        <div style={{ width: t.u(1200) * bracket, height: 2, background: t.palette.accent }} />
        <div style={{ ...headlineStyle(t, 48), fontWeight: 400, maxWidth: t.u(1300), ...def }}>{props.definition}</div>
        {props.example && <div style={{ ...bodyStyle(t, 30), fontStyle: 'italic', borderLeft: `3px solid ${alpha(t.palette.accent, 0.6)}`, paddingLeft: t.u(24), ...ex }}>“{props.example}”</div>}
      </div>
    </SceneShell>
  );
};

export const QuoteScene: React.FC<SceneProps<{ quote: string; author?: string; role?: string; emphasis?: string[] }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { sceneIn, words } = useSceneTiming();
  const qWords = props.quote.split(/\s+/);
  const qMap: number[] = [];
  const markP = progress(frame, sceneIn, t.f(24), 'expoOut');
  const author = useEnter((words[words.length - 1]?.f1 ?? sceneIn + t.f(40)) - t.f(10), { y: 16 });
  const emph = (props.emphasis ?? []).map((e) => e.toLocaleLowerCase('tr'));
  return (
    <SceneShell>
      <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: t.u(160) }}>
        <div style={{ position: 'absolute', left: t.u(120), top: t.u(40), fontFamily: `'${t.type.serif}'`, fontSize: t.u(520), lineHeight: 1, color: alpha(t.palette.accent, 0.22), transform: `translateY(${(1 - markP) * 80}px)`, opacity: markP }}>“</div>
        <div style={{ position: 'relative', maxWidth: t.u(1450) }}>
          <div style={{ fontFamily: `'${t.type.serif}'`, fontSize: t.u(props.quote.length > 140 ? 56 : 72), lineHeight: 1.22, color: t.palette.ink, fontStyle: 'italic', display: 'flex', flexWrap: 'wrap', columnGap: '0.25em' }}>
            {qWords.map((w, i) => {
              const norm = (x: string) => x.toLocaleLowerCase('tr-TR').replace(/[^\p{L}\p{N}]+/gu, '');
              let k = -1;
              for (let j = 0; j < words.length; j++) if (norm(words[j].text) === norm(w) && words[j].f0 >= (qMap[i - 1] ?? -1e9)) { k = j; break; }
              qMap[i] = k >= 0 ? words[k].f0 : (qMap[i - 1] ?? sceneIn) + t.f(4);
              const f0 = qMap[i];
              const o = progress(frame, f0 - t.f(2), t.f(10), 'cubicOut');
              const isE = emph.some((e) => w.toLocaleLowerCase('tr').startsWith(e));
              return <span key={i} style={{ opacity: 0.18 + 0.82 * o, color: isE && o > 0.5 ? t.palette.accent : undefined }}>{w}</span>;
            })}
          </div>
          {props.author && (
            <div style={{ marginTop: t.u(50), display: 'flex', alignItems: 'center', gap: t.u(20), ...author }}>
              <span style={{ width: t.u(60), height: 2, background: t.palette.accent }} />
              <span style={{ fontFamily: `'${t.type.body}'`, fontSize: t.u(30), fontWeight: 600, color: t.palette.ink }}>{props.author}</span>
              {props.role && <span style={{ fontFamily: `'${t.type.body}'`, fontSize: t.u(26), color: t.palette.muted }}>{props.role}</span>}
            </div>
          )}
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};

export const upperIf = (s: string, on: boolean) => (on ? upper(s) : s);
