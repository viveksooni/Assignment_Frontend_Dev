import { MailIcon, MapPin } from "lucide-react";
import React from "react";

function FooterQuickLink() {
  return (
    <div>
      <div className="text-white text-md">Quick Links:</div>
      <div className="flex gap-10 ml-10 mt-2 text-sm mb-10 underline-offset-2 cursor-pointer  ">
        <div className=" underline hover:underline-offset-4 hover:text-white">
          Who we are
        </div>
        <div className=" underline hover:underline-offset-4 hover:text-white">
          Board of Directors
        </div>
        <div className=" underline hover:underline-offset-4 hover:text-white">
          Our Team
        </div>
      </div>

      <div className="flex gap-5 flex-col">
        <div className="flex gap-2">
          <MapPin /> Indian Institute of Technology Kanpur, Kalyanpur, Kanpur
          Nagar, Uttar Pradesh-208016, India
        </div>
        <div className="flex gap-2">
          <MailIcon></MailIcon> siic@iitk.ac.in
        </div>
      </div>
    </div>
  );
}

export default FooterQuickLink;
