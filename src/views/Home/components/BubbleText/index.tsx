// libs
import { Fragment } from "react";

const CHAR_DELAY_MS = 35;

const getWordStartIndex = (words: string[], wordIndex: number) =>
  words.slice(0, wordIndex).reduce((total, word) => total + word.length + 1, 0);

const BubbleText = ({
  text,
  className
}: {
  text: string;
  className?: string;
}) => {
  const words = text.normalize("NFC").split(" ");

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => {
          const startIndex = getWordStartIndex(words, wordIndex);
          return (
            <Fragment key={wordIndex}>
              <span className="inline-block whitespace-nowrap">
                {[...word].map((char, charIndex) => (
                  <span
                    key={charIndex}
                    className="inline-block animate-[bubble-wave_5s_cubic-bezier(0.34,1.56,0.64,1)_infinite_backwards] motion-reduce:animate-none"
                    style={{
                      animationDelay: `${(startIndex + charIndex) * CHAR_DELAY_MS}ms`
                    }}
                  >
                    {char}
                  </span>
                ))}
              </span>
              {wordIndex < words.length - 1 && " "}
            </Fragment>
          );
        })}
      </span>
    </span>
  );
};

export default BubbleText;
