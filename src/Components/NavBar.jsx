import { Tally1, Tally1Icon } from "lucide-react";
import React, { useState } from "react";

function NavBar() {
  const [showList, setShowList] = useState(false);
  return (
    <div className=" text-sm flex justify-between items-center p-2 font-[400]">
      {/* Logo */}
      <div className="min-w-75 w-75 ">
        <img src="siic_logo.png" alt="siic logo" />
      </div>
      <div className="flex gap-10 items-center">
        <div
          onMouseEnter={() => setShowList(true)}
          onMouseLeave={() => {
            setShowList(false);
            console.log("mouse left");
          }}
          className="relative cursor-pointer"
        >
          What we offer
        </div>
        {showList ? (
          <ul className="top-22 rounded-md transition-opacity ease-in-out duration-300 border-1 border-gray-500 absolute flex flex-col gap-2 p-2 bg-white w-30">
            <li>Programs</li>
            <li>Facilities</li>
            <li>Mentors</li>
            <li>Co-founders</li>
            <li>Patents</li>
          </ul>
        ) : (
          ""
        )}
        <div>Startups</div>
        <div>Join Us</div>
        <div>Updates</div>
        <div className="text-amber-800 -ml-5 -mr-10">
          <Tally1Icon size={50} strokeWidth={0.5} />
        </div>
        <div>
          <button className="rounded-2xl text-xs px-4 py-2 text-white hover:bg-amber-600  transition-all ease-in-out duration-300  bg-amber-900">
            Incubate Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default NavBar;
