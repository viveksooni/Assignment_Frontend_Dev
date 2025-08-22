import React, { useState } from "react";
import CarouselCard from "./CarouselCard";

function EventCarousel() {
  const carouselCardData = [
    {
      src: "image.png",
      title: "  ASEAN - Indian Scale Hub Program 2025",
      location: "Bali, Indonesia",
      date: "3-5 July,2025",
    },
    {
      src: "image1.png",
      title: " Carousel 2",
      location: "Bali, Indonesia",
      date: "3-5 July,2025",
    },
    {
      src: "image.png",
      title: "  Carousel 3",
      location: "Bali, Indonesia",
      date: "3-5 July,2025",
    },
    {
      src: "image1.png",
      title: " Carousel 4",
      location: "Bali, Indonesia",
      date: "3-5 July,2025",
    },
    {
      src: "image.png",
      title: "Carousel 5",
      location: "Bali, Indonesia",
      date: "3-5 July,2025",
    },
    {
      src: "image1.png",
      title: "  Carousel 6",
      location: "Bali, Indonesia",
      date: "3-5 July,2025",
    },
    {
      src: "image.png",
      title: "  Carousel 7 ",
      location: "Bali, Indonesia",
      date: "3-5 July,2025",
    },
    {
      src: "image1.png",
      title: "  Carousel 8",
      location: "Bali, Indonesia",
      date: "3-5 July,2025",
    },
  ];
  const [index, setIndex] = useState(0);
  let totalBalls = Math.ceil(carouselCardData.length / 3);
  return (
    <div className="p-12 flex gap-6 relative w-full">
      {carouselCardData.slice(index, index + 3).map((data, i) => (
        <CarouselCard key={i} data={data} />
      ))}

      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex gap-4">
        {Array.from({ length: totalBalls }).map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i * 3)}
            className={`rounded-full border border-gray-500 w-4 h-4 flex items-center justify-center cursor-pointer transition-all duration-200 ${
              Math.floor(index / 3) === i
                ? "bg-amber-500 border-gray-600"
                : "bg-transparent"
            }`}
          >
            {Math.floor(index / 3) === i && (
              <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default EventCarousel;
