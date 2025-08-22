import {
  ArrowLeftFromLine,
  ArrowRight,
  ArrowRightFromLine,
  Calendar,
  CalendarSearch,
  MapPin,
} from "lucide-react";
import React from "react";

function CarouselCard({ data = {} }) {
  const { src, title, date, location } = data;

  return (
    <div className="bg-neutral-100 text-neutral-700 max-w-[250px] p-4 min-w-[250px] rounded-2xl flex flex-col justify-between h-full group">
      <div className="peer mx-auto w-full">
        <div className="overflow-hidden rounded-2xl">
          <img
            src={src}
            alt="carousel-1"
            className="mx-auto scale-110   group-hover:scale-125 object-fill transition-all duration-300 ease-in-out max-w-[200px] w-full "
          />
        </div>

        <div className=" p-1 mt-5 font-normal ">{title}</div>
        <hr className="text-neutral-300 mt-4 mb-2 mx-4" />
        <div className="text-xs flex justify-between">
          <div className="flex gap-1">
            <MapPin color="#fcb284" size={15}></MapPin> {location}
          </div>
          <div className="flex gap-1">
            <Calendar color="#fcb284" size={15}></Calendar> {date}
          </div>
        </div>
      </div>

      <div className="flex gap-2 font-normal peer items-center  hover:underline hover:text-amber-600 hover:underline-offset-4 transition-all duration-100 ease-in-out">
        Go To Website{" "}
        <ArrowRight
          size={20}
          className="group-hover:-rotate-45  transition-all duration-400 ease-in-out"
        ></ArrowRight>
      </div>
    </div>
  );
}

export default CarouselCard;
