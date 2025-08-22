import { SquareArrowOutUpRight } from "lucide-react";
import React, { useState } from "react";

function Card({ details = {} }) {
  const { venue, src, title, description, date, year } = details;
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`border-1 group border-neutral-200 max-w-3xl rounded-2xl m-4 p-2 overflow-hidden  transition-all h-115 
      }`}
    >
      <div className="rounded-2xl overflow-hidden">
        <img
          src={src}
          alt="image of event"
          className={`w-full group-hover:scale-105  transition-all ease-in-out duration-600 h-75 `}
        />
      </div>
      <div className="p-4 capitalize">
        <h2 className="font-semibold text-xl">{title}</h2>
        <p className="max-w-2xl text-sm text-neutral-600">{description}</p>
        <div className="flex justify-between">
          <div className="flex-1">
            <hr className="mt-3 text-neutral-200" />
            <div className="flex gap-2 group-hover:gap-6 transition-all ease-in-out duration-600 text-sm font-semibold items-center mt-2 text-neutral-500">
              <div>{venue} | </div>
              <div>{date} | </div>
              <div>{year}</div>
            </div>
          </div>
          <button className="ml-6 transition-all ease-in-out duration-600">
            {hover ? (
              <img
                className="w-8  "
                src="maximize.png"
                alt="external link icon"
              />
            ) : (
              <SquareArrowOutUpRight size={32} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;
