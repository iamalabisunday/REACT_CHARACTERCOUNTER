import {useState} from "react";
import PatternCount from "./assets/images/pattern-character-count.svg";
import PatternSentenceCount from "./assets/images/pattern-sentence-count.svg";
import PatternWordCount from "./assets/images/pattern-word-count.svg";
import {RxBox} from "react-icons/rx";
import {RxCheckbox} from "react-icons/rx";
import {MdKeyboardArrowLeft} from "react-icons/md";
import Counter from "./Counter";
import LetterDensity from "./LetterDensity";

export default function Textarea({mode}) {
  const [excludeSpacesCheck, setExcludeSpacesCheck] = useState(false);
  const [characterLimitCheck, setCharacterLimitCheck] = useState(false);
  const [text, setText] = useState("");
  const [limit, setLimit] = useState("");

  const processedText = () => {
    let currentText = text;
    if (excludeSpacesCheck) currentText = currentText.replace(/\s/g, "");
    if (characterLimitCheck && limit) currentText = currentText.slice(0, parseInt(limit, 10));
    return currentText;
  };

  const characterCount = () => processedText().length;

  const wordCount = () => {
    const words = processedText()
      .split(/\s+/)
      .filter((word) => word !== "");
    return words.length;
  };

  const sentencesCount = () => {
    const sentences = processedText()
      .split(/[.?!]/)
      .filter((s) => s !== "");
    return sentences.length;
  };

  const readingTime = () => {
    const wordsPerMinute = 200;
    const minutes = Math.ceil(wordCount() / wordsPerMinute);
    return minutes;
  };

  return (
    <div className="flex flex-col gap-12 flex-grow ">
      <div className="flex-grow">
        <textarea
          className={`${
            mode
              ? "bg-neutral-800 border-neutral-600 text-neutral-100"
              : "bg-neutral-100 border-neutral-200 text-neutral-700"
          } w-full h-[200px] p-5 border-2 rounded-2xl resize-none focus:outline-none text-[20px] leading-6`}
          placeholder="Start typing here..(or paste your text)"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div
          className={`w-full flex justify-between items-center flex-wrap gap-3 ${
            mode ? "text-neutral-200" : "text-neutral-900"
          }`}
        >
          <div className="w-fit flex gap-6 items-center">
            <label
              className="inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
              onClick={() => setExcludeSpacesCheck(!excludeSpacesCheck)}
            >
              <span>{excludeSpacesCheck ? <RxCheckbox /> : <RxBox />}</span>
              <span>Exclude Spaces</span>
            </label>
            <label
              className="inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
              onClick={() => setCharacterLimitCheck(!characterLimitCheck)}
            >
              <span>{characterLimitCheck ? <RxCheckbox /> : <RxBox />}</span>
              <span>Set Character Limit</span>
            </label>
            {characterLimitCheck && (
              <input
                type="number"
                value={limit}
                onChange={(e) => setLimit(e.target.value)}
                placeholder="Limit"
                className="border p-2 rounded"
              />
            )}
          </div>
          <div className="w-fit flex justify-start items-start whitespace-nowrap">
            <p className="w-fit flex justify-start items-center">
              Approx. reading time:
              <span>
                <MdKeyboardArrowLeft />
              </span>
              {readingTime()} minute{readingTime() !== 1 && "s"}
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-6">
        <div className="flex gap-4">
          <div className="w-full flex justify-between items-center bg-purple-400 rounded-[8px] text-black">
            <Counter title="Total Characters" value={characterCount()} />
            <img src={PatternCount} alt="pattern" />
          </div>
          <div className="w-full flex justify-between items-center bg-yellow rounded-[8px] text-black">
            <Counter title="Word Count" value={wordCount()} />
            <img src={PatternWordCount} alt="pattern" />
          </div>
          <div className="w-full flex justify-between items-center bg-orange-500 rounded-[8px] text-black">
            <Counter title="Sentence Count" value={sentencesCount()} />
            <img src={PatternSentenceCount} alt="pattern" />
          </div>
        </div>
        <LetterDensity mode={mode} text={processedText()} />
      </div>
    </div>
  );
}
