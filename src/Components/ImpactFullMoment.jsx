import React from "react";
import HighLightedText from "./HighLightedText";
function ImpactFullMoment() {
  return (
    <div className=" max-w-xl flex gap-8 flex-col p-12 ">
      <h2 className="text-4xl   ">
        A Look Back at our Impactful <HighLightedText>Moments</HighLightedText>
      </h2>
      <h3 className="text-normal text-lg text-neutral-900 font-medium">
        {" "}
        Relive the milestones that shaped our journey of innovation and impact.
      </h3>
      <p className=" text-neutral-500">
        Our past events showcase the vibrant spirit of collaboration,
        cerativity, and growth, Each gathering brought together brilliant minds
        to share ideas, build connections.
      </p>
      <p  className=" text-neutral-500">
        From insightful talks to hands-on workshops, these moemnts highlist our
        ongoing commitment to innovation and community-building. Take a look
        back and celebrate the progress we've made together{" "}
      </p>
    </div>
  );
}

export default ImpactFullMoment;
