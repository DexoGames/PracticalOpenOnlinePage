import { useEffect, useState } from "react";

const TYPE_SPEED = 100;
const DELETE_SPEED = 50;
const PAUSE = 300;

/**
 * Cycles the animated nav-brand suffix: holds each word, deletes it, pauses,
 * then types the next one.
 *
 * @param suffixes  Words to cycle through (display starts on suffixes[0]).
 * @param holdTimes How long (ms) to hold each word, indexed by suffix.
 */
export function useNavBrandTyper(
  suffixes: string[],
  holdTimes: number[],
  enabled: boolean,
): string {
  const [text, setText] = useState(suffixes[0] ?? "");

  useEffect(() => {
    if (!enabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = 0;
    let timer: ReturnType<typeof setTimeout>;
    let interval: ReturnType<typeof setInterval>;

    const typeText = (word: string, done: () => void) => {
      let i = 0;
      setText("");
      interval = setInterval(() => {
        i++;
        setText(word.slice(0, i));
        if (i >= word.length) {
          clearInterval(interval);
          done();
        }
      }, TYPE_SPEED);
    };

    const deleteText = (done: () => void) => {
      let len = suffixes[index].length;
      interval = setInterval(() => {
        len--;
        setText(suffixes[index].slice(0, len));
        if (len <= 0) {
          clearInterval(interval);
          done();
        }
      }, DELETE_SPEED);
    };

    const cycle = () => {
      const holdTime = holdTimes[index] ?? 3000;
      timer = setTimeout(() => {
        deleteText(() => {
          index = (index + 1) % suffixes.length;
          timer = setTimeout(() => typeText(suffixes[index], cycle), PAUSE);
        });
      }, holdTime);
    };

    cycle();

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [enabled, suffixes, holdTimes]);

  return text;
}
