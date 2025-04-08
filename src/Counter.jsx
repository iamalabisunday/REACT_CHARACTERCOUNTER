export default function Counter({title, value}) {
  return (
    <div className="w-fit flex flex-col justify-start p-4">
      <span className="text-6xl font-bold">{value < 10 ? `0${value}` : value}</span>
      <p className="text-[20px]">{title}</p>
    </div>
  );
}
