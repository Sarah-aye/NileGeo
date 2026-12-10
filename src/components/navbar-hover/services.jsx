import Link from "next/link";

export default function ServiceHover({
  items,
  title,
  body,
  btnText = "",
  lang = "en",
}) {
  const isArabic = lang === "ar";
  return (
    <div className="flex grow items-center justify-between w-full max-w-full h-auto bg-gray-100 ">
      <div className=" flex gap-10  p-20">
        <div className="flex gap-10">
          <div className="flex flex-col gap-4 w-1/3">
            <h1 className="text-gray-900 font-serif text-2xl sm:text-3xl font-bold tracking-tight leading-snug">
              {title}
            </h1>

            <p className="text-gray-900 font-sans text-sm sm:text-base leading-relaxed">
              {body}
            </p>

            <button className="w-fit p-4 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-wide text-gray-20">
              {isArabic ? `استكشف ${btnText}` : `Explore our ${btnText}`}{" "}
            </button>
          </div>
          {Object.entries(items ?? {}).map(([headings, links]) => (
            <div key={headings} className="flex flex-col gap-2">
              <h4 className="text-emerald-950 font-serif text-base font-bold tracking-wide">
                {headings}
              </h4>
              {links.map((ele) => (
                <Link
                  key={ele.href}
                  href={ele.href}
                  className="text-gray-800 hover:text-emerald-700 font-sans text-sm font-medium leading-snug transition-colors"
                >
                  {ele.name}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
