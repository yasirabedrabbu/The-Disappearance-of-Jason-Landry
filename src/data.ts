import {FPS, s} from "./theme";

export type Tr = "fade" | "slide" | "zoom" | "flash";
export type Shot = {id: string; from: number; tr: Tr};

// shot number -> image file id (8-char hash at the end of each original file name)
export const IMG: Record<string, string> = {
  "1": "891ff001", "2": "d9668669", "3": "c4c6c793", "4": "ee13ca95", "5": "a7763da6",
  "6": "c075849a", "7": "ebd18fb0", "8": "bb3bc804", "9": "3734b820", "10": "5a653793",
  "11": "658c9cda", "12": "50624cee", "13": "981ef83b", "14": "ed24204a", "15": "757395f3",
  "16": "8345d14c", "17": "40ea58b9", "18": "bec9f891", "19": "cbd1afa1", "20": "e4d45364",
  "21": "5bcf4c46", "22": "0a222e2d", "23": "48268c16", "24": "96efabe3", "25": "f995a049",
  "26": "f61a5e8b", "27": "1470253c", "28": "1e2e14fd", "29": "4fbb2e53", "30": "6bb9a9cd",
  "31": "af4b9a62", "32": "e92c8d81", "33": "cce69cee", "34": "5c304907", "35": "3ffe8ca0",
  "36": "6067bbd9", "37": "e61e6845", "38": "4ebd1494", "39": "9bbc7a10", "40": "92ece779",
  "41": "eebda3a7", "42": "6161ad0c", "43": "32ae4081", "44": "2f7fb30e", "45": "5bc8b198",
  "46": "f2cea0ef", "47": "e0648b78", "48": "022d9e65", "49": "3bf8d72e", "50": "64152934",
  "51": "b20b3382",
};
const S = (n: string, from: number, tr: Tr = "fade"): Shot => ({id: IMG[n], from, tr});

type Base = {t: number; d: number}; // seconds inside the chapter
export type Callout = Base &
  (
    | {kind: "tag"; title: string; sub?: string}
    | {kind: "big"; lines: string[]; kicker?: string}
    | {kind: "stat"; value: number; suffix?: string; label: string; sub?: string}
  );

export type Chapter = {
  n: number;
  title: string;
  audio: string;
  srt: string;
  audioSec: number;
  trimSec?: number;
  shots: Shot[];
  callouts: Callout[];
};

export const CHAPTERS: Chapter[] = [
  {
    n: 1, title: "THE DISAPPEARANCE", audio: "audio/a1.mp3", srt: "srt/a1.srt", audioSec: 66.69,
    shots: [
      S("34", 0), S("5", 4.4, "slide"), S("39", 8.3), S("47", 12.2, "zoom"), S("50", 15.6),
      S("27", 20.3, "slide"), S("22", 25.0), S("4", 30.2, "zoom"), S("29", 35.6, "flash"),
      S("38", 41.2), S("11", 44.9, "slide"), S("43", 49.0), S("16", 52.4, "slide"),
      S("31", 55.4), S("35", 61.0, "slide"), S("46", 64.8, "zoom"),
    ],
    callouts: [
      {t: 0.4, d: 3.8, kind: "tag", title: "DECEMBER 2020", sub: "San Marcos, Texas"},
      {t: 15.8, d: 2.3, kind: "tag", title: "KEYS IN THE IGNITION"},
      {t: 18.3, d: 5.4, kind: "tag", title: "PASSENGER DOOR LOCKED", sub: "Phone, wallet and keys left behind"},
      {t: 25.3, d: 4.4, kind: "big", lines: ["JASON LANDRY", "IS GONE"]},
      {t: 41.4, d: 5.0, kind: "tag", title: "TEXAS STATE UNIVERSITY", sub: "Freshman · first semester finished"},
      {t: 49.4, d: 5.6, kind: "tag", title: "MISSOURI CITY, TEXAS", sub: "His father, Kent, is a pastor"},
      {t: 55.7, d: 5.0, kind: "tag", title: "DECEMBER 13, 2020", sub: "Evening · leaves San Marcos"},
      {t: 65.0, d: 2.2, kind: "big", lines: ["HE NEVER", "MADE IT."]},
    ],
  },
  {
    n: 2, title: "THE DIGITAL TRAIL", audio: "audio/a2.mp3", srt: "srt/a2.srt", audioSec: 63.87,
    shots: [
      S("12", 0), S("30", 3.7, "slide"), S("7", 9.8), S("51", 15.4, "zoom"), S("32", 19.2),
      S("23", 24.9, "slide"), S("40", 31.6), S("17", 38.0, "slide"), S("28", 43.5, "zoom"),
      S("33", 50.6, "slide"), S("20", 58.8),
    ],
    callouts: [
      {t: 3.9, d: 4.5, kind: "tag", title: "SNAPCHAT OPENED", sub: "One of the last signs of digital activity"},
      {t: 11.8, d: 3.6, kind: "tag", title: "DIGITAL FOOTPRINT", sub: "Essentially stops"},
      {t: 15.6, d: 3.4, kind: "tag", title: "JUST OVER 1 HOUR", sub: "Before the car was found"},
      {t: 19.4, d: 3.6, kind: "big", lines: ["HERE IS WHERE", "IT GETS STRANGE"]},
      {t: 24.8, d: 3.4, kind: "tag", title: "PHONE: ON · SIGNAL: YES"},
      {t: 28.4, d: 3.3, kind: "tag", title: "MAGNOLIA AVE & AUSTIN ST", sub: "Area after which the phone appears unused"},
      {t: 31.9, d: 5.6, kind: "big", lines: ["ON", "SIGNAL", "SILENT"]},
      {t: 38.2, d: 4.8, kind: "tag", title: "DATA ACCESSED", sub: "Most of the data on his phone and computer"},
      {t: 43.8, d: 5.6, kind: "tag", title: "NO PUBLIC EXPLANATION", sub: "For where the digital trail ends"},
      {t: 51.0, d: 7.0, kind: "tag", title: "LULING, TEXAS", sub: "About 30 min from San Marcos · 140 mi west of Houston"},
    ],
  },
  {
    n: 3, title: "SALT FLAT ROAD", audio: "audio/a3.mp3", srt: "srt/a3.srt", audioSec: 56.92,
    shots: [
      S("2", 0), S("41", 7.2, "slide"), S("45", 13.6, "zoom"), S("48", 17.3), S("19", 24.1, "slide"),
      S("36", 28.3), S("42", 33.8, "slide"), S("37", 40.6), S("21", 46.8, "slide"), S("44", 52.0, "zoom"),
    ],
    callouts: [
      {t: 0.5, d: 5.5, kind: "tag", title: "SALT FLAT ROAD", sub: "Caldwell County, Texas · shortly after midnight"},
      {t: 7.5, d: 5.0, kind: "tag", title: "NISSAN ALTIMA", sub: "Crashed into trees and a barbed wire fence"},
      {t: 17.3, d: 6.6, kind: "big", lines: ["EMPTY", "LIGHTS ON", "KEYS IN IGNITION", "PASSENGER DOOR LOCKED"]},
      {t: 24.4, d: 3.8, kind: "tag", title: "VOLUNTEER FIREFIGHTER", sub: "Did not go inside"},
      {t: 28.5, d: 3.1, kind: "tag", title: "STATE TROOPER", sub: "About an hour later"},
      {t: 35.6, d: 5.0, kind: "big", lines: ["TWO RESPONDERS.", "TWO VISITS.", "NOBODY OPENED", "THE DOOR."]},
      {t: 40.8, d: 5.0, kind: "tag", title: "CALL FROM DPS", sub: "To Jason's mother, Lisa"},
      {t: 47.4, d: 4.2, kind: "tag", title: "LOCATION UNKNOWN", sub: "Found the car · not Jason"},
    ],
  },
  {
    n: 4, title: "THE EVIDENCE", audio: "audio/a4.mp3", srt: "srt/a4.srt", audioSec: 63.48,
    shots: [
      S("41", 0), S("13", 3.9, "slide"), S("8", 11.9, "zoom"), S("6", 17.4, "slide"), S("22", 27.0),
      S("9", 31.6, "slide"), S("3", 37.0), S("25", 43.0, "zoom"), S("27", 48.0, "slide"), S("4", 54.3),
    ],
    callouts: [
      {t: 0.4, d: 3.3, kind: "tag", title: "IMPOUND YARD", sub: "The next morning"},
      {t: 4.0, d: 7.0, kind: "tag", title: "REGISTERED OWNER: HIS FATHER", sub: "Enters through the unlocked driver's side door"},
      {t: 12.1, d: 4.8, kind: "tag", title: "PHONE FOUND", sub: "Between the driver's seat and center console"},
      {t: 17.6, d: 8.6, kind: "tag", title: "BACKPACK", sub: "Wallet · laptop · gaming equipment · small amount of marijuana"},
      {t: 27.3, d: 4.0, kind: "stat", value: 900, suffix: " FT", label: "FROM THE CAR", sub: "The crash scene"},
      {t: 32.2, d: 10.4, kind: "tag", title: "CLOTHING IN THE ROADWAY", sub: "Shirt · shorts · socks · underwear · shoes · wristwatch"},
      {t: 43.3, d: 4.6, kind: "tag", title: "ONE BLOODSTAIN", sub: "On the clothes · photos released by the sheriff's office"},
      {t: 48.3, d: 5.6, kind: "tag", title: "BLOOD INSIDE THE CAR", sub: "A small amount, per Jason's mother"},
      {t: 54.8, d: 8.0, kind: "big", lines: ["900 FT.", "PHONE. WALLET.", "LEFT BEHIND."]},
    ],
  },
  {
    n: 5, title: "THE SEARCH", audio: "audio/a5.mp3", srt: "srt/a5.srt", audioSec: 66.59, trimSec: 60.4,
    shots: [
      S("34", 0), S("14", 5.2, "slide"), S("49", 8.5), S("18", 11.0, "zoom"), S("28", 17.2, "slide"),
      S("29", 26.2), S("10", 29.8, "slide"), S("25", 35.4, "zoom"), S("43", 40.2), S("16", 49.5, "slide"),
      S("1", 55.5, "zoom"),
    ],
    callouts: [
      {t: 0.3, d: 4.8, kind: "tag", title: "DECEMBER 14, 2020", sub: "Jason is declared missing"},
      {t: 5.4, d: 5.4, kind: "tag", title: "TEXAS EQUISEARCH JOINS", sub: "Volunteer search groups + law enforcement"},
      {t: 11.6, d: 4.2, kind: "tag", title: "POND IN LULING DRAINED", sub: "Investigators believed it might hold clues"},
      {t: 16.1, d: 1.6, kind: "tag", title: "FOUND: NOTHING"},
      {t: 17.9, d: 7.8, kind: "tag", title: "CALDWELL COUNTY SHERIFF'S OFFICE", sub: "Timeline · new photos · updates"},
      {t: 26.5, d: 3.0, kind: "tag", title: "ACTIVE MISSING PERSON CASE"},
      {t: 30.0, d: 6.6, kind: "big", kicker: "THE SHERIFF'S OFFICE SAYS", lines: ["NO EVIDENCE OF A CRIME", "NO EVIDENCE OF FOUL PLAY"]},
      {t: 40.5, d: 8.2, kind: "tag", title: "NOT SUSPECTS OR PERSONS OF INTEREST", sub: "Parents · family members · an ex-girlfriend who lived out of state"},
      {t: 50.5, d: 5.0, kind: "tag", title: "KENT LANDRY", sub: "On the frustration of that position"},
      {t: 55.8, d: 4.4, kind: "big", lines: ["A CRIME?", "OR A MAN WHO IS", "SIMPLY MISSING?"]},
    ],
  },
];

export const INTRO = s(4.5);
export const OUTRO = s(7);
const TAIL = s(0.7);

export type PlacedChapter = Chapter & {from: number; frames: number; narrationFrames: number};

export const layout = (() => {
  let at = INTRO;
  const chapters: PlacedChapter[] = CHAPTERS.map((c) => {
    const narrationFrames = Math.ceil((c.trimSec ?? c.audioSec) * FPS);
    const frames = narrationFrames + TAIL;
    const placed = {...c, from: at, frames, narrationFrames};
    at += frames;
    return placed;
  });
  return {chapters, outroFrom: at, total: at + OUTRO};
})();