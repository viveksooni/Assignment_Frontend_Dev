import React from "react";
import HighLightedText from "./HighLightedText";
import Card from "./Card";

function UpcomingEventSection() {
  const obj = [
    {
      id: 1,
      title: "Abhivyakti 26",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.",

      venue: "IIT Kanpur",
      date: "17 - 19 January",
      year: "2025",
      src: "/Abhivyakti_2025_poster.jpg",
    },
    {
      id: 2,
      title: "Aarohan",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
      src: "/aarohan_jan_2023.jpg",
      venue: "IIT Kanpur",
      date: "17 - 19 January",
      year: "2025",
    },
  ];
  return (
    <div className="-translate-y-29 rounded-4xl bg-white  px-30 ">
      <div className="pt-10 text-4xl ">
        Upcoming <HighLightedText>Events</HighLightedText>
      </div>

      <div className="grid grid-cols-3 items-center py-10 ">
        <div className="col-span-2">
          <Card details={obj[0]}></Card>
        </div>
        <div>
          <Card details={obj[1]}></Card>
        </div>
      </div>
    </div>
  );
}

export default UpcomingEventSection;
