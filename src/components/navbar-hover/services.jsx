import Link from "next/link";

export default function ServiceHover({ items, title, body, btnText = "" }) {
  return (
    <div className="flex grow items-center justify-between w-full max-w-full h-auto bg-gray-100 ">
      <div className=" flex gap-10  p-20">
        <div className="flex gap-10">
          <div className="flex flex-col gap-4 w-1/3">
            <h1 className="text-gray-900">{title}</h1>

            <p className="text-gray-900">{body}</p>

            <button className="w-fit p-4 rounded-full">
              explore our {btnText}{" "}
            </button>
          </div>
          {Object.entries(items ?? {}).map(([headings, links]) => (
            <div key={headings} className="flex flex-col">
              <h4 className="text-black">{headings}</h4>
              {links.map((ele) => (
                <Link key={ele.href} href={ele.href} className="text-black ">
                  {ele.name}
                </Link>
              ))}
            </div>
          ))}
          {/* {items.map((item) => {
            <div key={item} className="flex flex-col">
              <h4 className="text-black">{item}</h4>
              {item.map((ele) => {
                <link key={ele.name} rel="stylesheet" href={ele.href}>
                  {ele.name}
                </link>;
              })}
            </div>;
          })} */}
        </div>
        {/* <div className="flex flex-col">
          <ul className="text-black gap-2">
            <li className="text-black">one</li>
            <li>one</li>
            <li>one</li>
            <li>one</li>
            <li>one</li>
          </ul>
        </div>
        <div className="flex flex-col">
          <ul className="text-black">
            <li>one</li>
            <li>one</li>
            <li>one</li>
            <li>one</li>
            <li>one</li>
          </ul>
        </div>
        <div className="flex flex-col">
          <ul className="text-black">
            <li>one</li>
            <li>one</li>
            <li>one</li>
            <li>one</li>
            <li>one</li>
          </ul>
        </div> */}
      </div>
    </div>
  );
}
