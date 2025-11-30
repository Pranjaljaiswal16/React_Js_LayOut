import React from "react";

const Plans = () => {
  return (
    <div className="py-[100px] px-2">
      <div className=" max-w-[1240px] mx-auto md:grid grid-cols-3 gap-6 ">
        <div className="shadow-xl h-[400px] bg-slate-200 hover:scale-105 duration-500 my-4">
          first
        </div>
        <div className="shadow-xl h-[400px] bg-slate-200 hover:scale-105 duration-500 my-4">
          Second
        </div>
        <div
          className="shadow-xl h-[400px] bg-slate-200
        hover:scale-105 duration-500 my-4"
        >
          Third
        </div>
      </div>
    </div>
  );
};

export default Plans;
