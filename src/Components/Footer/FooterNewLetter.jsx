import React from "react";

function FooterNewLetter() {
  return (
    <div className="text-white flex gap-6 flex-col text-lg">
      <h2>SignUp for NewsLetter</h2>
      <div className="flex flex-col gap-4 text-gray-900">
        <input
          type="text"
          placeholder="Name"
          className="p-1 outline-none px-2 bg-white rounded-lg "
        />
        <input
          type="text"
          placeholder="Email"
          className=" p-1 px-2 outline-none bg-white rounded-lg text-gray-900"
        />
      </div>
      <button className="border-b-2 border-dotted -mt-2 ml-45 text-xs cursor-pointer">
        Subscribe
      </button>
    </div>
  );
}

export default FooterNewLetter;
