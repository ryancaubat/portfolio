"use client";

import { useEffect, useState } from "react";

export default function TypingText({ words }) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    // Visitors who prefer less motion just see the first word.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let wordIndex = 0;
    let length = words[0].length;
    let deleting = true;
    let timer;

    const tick = () => {
      length += deleting ? -1 : 1;
      setText(words[wordIndex].slice(0, length));

      let delay = deleting ? 40 : 80;
      if (!deleting && length === words[wordIndex].length) {
        deleting = true;
        delay = 1500;
      } else if (deleting && length === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 300;
      }
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 1500);
    return () => clearTimeout(timer); // stop the timer when the component is removed
  }, [words]);

  return (
    <span className="font-bold text-ink">
      {text}
      <span className="ml-1 inline-block h-5 w-2 translate-y-0.5 bg-accent motion-safe:animate-pulse" aria-hidden="true" />
    </span>
  );
}
