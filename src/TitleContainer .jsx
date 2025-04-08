export default function TitleContainer({mode}) {
  return (
    <div className={`w-full flex flex-col justify-center items-center gap-8`}>
      <h1
        className={`w-130 text-6xl text-center font-bold ${
          mode ? "text-neutral-100-dark" : "text-neutral-900-light"
        }`}
      >
        Analyze your text in real-time.
      </h1>
    </div>
  );
}
