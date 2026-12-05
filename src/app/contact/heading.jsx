export default function Heading({ item = "" }) {
  return (
    <div className="flex items-center justify-between h-auto max-w-full">
      <h1 className="text-gray-800 font-sans text-2xl">{item}</h1>
    </div>
  );
}
