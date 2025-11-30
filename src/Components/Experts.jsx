import React from "react";
import Laptop from "../Assets/assets/laptop.jpg";

const Experts = () => {
  return (
    <div className="max-w-[1240px] mx-auto  md:grid grid-cols-2 my-10 p-2">
      <div className=" col-span-1 md:w-[80%] text-center">
        <img src={Laptop} alt="Laptop" className="inline" />
      </div>
      <div className="border  col-span-1 flex flex-col justify-center items-center">
        <h1 className="text-[#00df9a] font-bold m-2">LEARN FROM EXPERTS</h1>
        <p className="m-2 text-justify">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nostrum
          corrupti iure nihil nam. Tempora, doloremque pariatur. Vel consequatur
          amet totam?
        </p>

        <button className="bg-black text-white font-semibold p-3 rounded-lg m-2 ">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Experts;
