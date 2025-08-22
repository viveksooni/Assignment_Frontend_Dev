import { useState } from "react";
import "./App.css";
import NavBar from "./Components/NavBar";
import HeroSection from "./Components/HeroSection";
import ImpactFullMoment from "./Components/ImpactFullMoment";

import UpcomingEventSection from "./Components/UpcomingEventSection";
import EventCarousel from "./Components/EventCarousel";
import Footer from "./Components/Footer/Footer";
function App() {
  return (
    <>
      <NavBar></NavBar>
      <HeroSection></HeroSection>
        <UpcomingEventSection></UpcomingEventSection>
      <div className="flex gap-5 pb-20 translate-y-5 rounded-b-2xl bg-white -mt-20 min-h-[600px]">
      <ImpactFullMoment></ImpactFullMoment>
        <EventCarousel></EventCarousel>
      </div>
      <Footer></Footer>
    </>
  );
}

export default App;
