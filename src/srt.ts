import {useEffect, useState} from "react";
import {cancelRender, continueRender, delayRender, staticFile} from "remotion";

export type Cue = {start: number; end: number; text: string};

const toSec = (t: string) => {
  const m = t.trim().match(/(\d+):(\d+):(\d+)[,.](\d+)/);
  return m ? +m[1] * 3600 + +m[2] * 60 + +m[3] + +m[4] / 1000 : 0;
};

export const parseSrt = (raw: string): Cue[] =>
  raw
    .replace(/^\uFEFF/, "")
    .split(/\r?\n\s*\r?\n/)
    .map((block) => {
      const lines = block.trim().split(/\r?\n/);
      const i = lines.findIndex((l) => l.includes("-->"));
      if (i < 0) return null;
      const [a, b] = lines[i].split("-->");
      return {start: toSec(a), end: toSec(b), text: lines.slice(i + 1).join(" ").replace(/\s+/g, " ").trim()};
    })
    .filter((c): c is Cue => c !== null && c.text.length > 0);

export const mergeCues = (cues: Cue[]): Cue[] => {
  const out: Cue[] = [];
  for (const c of cues) {
    const p = out[out.length - 1];
    if (p && !/[.!?…]["”')]?$/.test(p.text) && c.start - p.end < 0.6 && p.text.length + c.text.length < 120) {
      p.end = Math.max(p.end, c.end);
      p.text += " " + c.text;
    } else out.push({...c});
  }
  return out;
};

export const useSrt = (file: string, maxSec?: number): Cue[] => {
  const [cues, setCues] = useState<Cue[]>([]);
  const [handle] = useState(() => delayRender(`srt ${file}`));
  useEffect(() => {
    fetch(staticFile(file))
      .then((r) => r.text())
      .then((txt) => {
        const all = mergeCues(parseSrt(txt));
        setCues(maxSec ? all.filter((c) => c.start < maxSec) : all);
        continueRender(handle);
      })
      .catch((e) => cancelRender(e));
  }, [file, maxSec, handle]);
  return cues;
};