import {useState, useMemo} from "react";

export default function LetterDensity({mode, text}) {
  const [showAllLetters, setShowAllLetters] = useState(false);

  const letterCounts = useMemo(() => {
    if (!text) return {};

    const counts = {};
    const normalizedText = text.toLowerCase().replace(/[^a-z]/g, "");

    for (const char of normalizedText) {
      counts[char] = (counts[char] || 0) + 1;
    }

    return counts;
  }, [text]);

  const totalLetters = useMemo(() => {
    return Object.values(letterCounts).reduce((sum, count) => sum + count, 0);
  }, [letterCounts]);

  const sortedLetters = useMemo(() => {
    return Object.entries(letterCounts).sort(([, countA], [, countB]) => countB - countA);
  }, [letterCounts]);

  const displayedLetters = useMemo(() => {
    return showAllLetters ? sortedLetters : sortedLetters.slice(0, 5);
  }, [sortedLetters, showAllLetters]);

  return (
    <div
      className={`${mode ? "text-neutral-200" : "text-neutral-900"} flex flex-col rounded-md gap-5`}
    >
      <span className="text-2xl font-bold">Letter Density</span>
      {totalLetters === 0 ? (
        <p>No characters found. Start typing to see letter density.</p>
      ) : (
        <div className={`mt-2 overflow-x-auto ${showAllLetters ? "max-h-none" : "max-h-[500px]"}`}>
          {displayedLetters.map(([letter, count]) => {
            const percentage = totalLetters > 0 ? (count / totalLetters) * 100 : 0;
            return (
              <div className="flex items-center p-2 rounded-md my-1" key={letter}>
                <span className="text-[1rem]">{letter}</span>
                <div
                  className={`ml-2 rounded-md w-full ${
                    mode ? "bg-neutral-800" : "bg-neutral-100"
                  } h-4`}
                >
                  <div
                    className="rounded-md h-full"
                    style={{width: `${percentage}%`, backgroundColor: "purple"}}
                  ></div>
                </div>
                <span className="ml-2 flex items-center gap-4">
                  <div>{count}</div>
                  <div>{percentage.toFixed(2)}%</div>
                </span>
              </div>
            );
          })}
        </div>
      )}
      {sortedLetters.length > 5 && totalLetters > 0 && (
        <button
          className="w-fit flex justify-start cursor-pointer"
          onClick={() => setShowAllLetters(!showAllLetters)}
        >
          {showAllLetters ? "Show less " : "Show more"}
        </button>
      )}
    </div>
  );
}
