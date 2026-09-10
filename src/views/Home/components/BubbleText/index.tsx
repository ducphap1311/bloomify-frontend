const CHAR_DELAY_MS = 35;

const BubbleText = ({
  text,
  className
}: {
  text: string;
  className?: string;
}) => {
  const chars = [...text.normalize("NFC")];

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {chars.map((char, index) => (
          <span
            key={index}
            className="inline-block animate-[bubble-wave_5s_cubic-bezier(0.34,1.56,0.64,1)_infinite_backwards] whitespace-pre motion-reduce:animate-none"
            style={{ animationDelay: `${index * CHAR_DELAY_MS}ms` }}
          >
            {char}
          </span>
        ))}
      </span>
    </span>
  );
};

export default BubbleText;
