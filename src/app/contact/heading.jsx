export default function Heading({ item = "", contactInfo = "" }) {
  return (
    <div className="flex flex-col items-center text-center w-full max-w-3xl mx-auto px-4 py-8 gap-3">
      <h1 className="text-gray-900 font-sans text-3xl sm:text-4xl font-bold tracking-tight">
        {item}
      </h1>
      {contactInfo && (
        <p className="text-gray-600 font-sans text-base sm:text-lg max-w-2xl leading-relaxed">
          {contactInfo}
        </p>
      )}
    </div>
  );
}
