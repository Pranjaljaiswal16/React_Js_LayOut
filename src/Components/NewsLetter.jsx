import React from "react";

const NewsLetter = () => {
  return (
    <div className="w-full p-4 bg-[#2699fb]">
      <div className="max-w-[1240px] md:mx-auto flex justify-between py-[50px]">
        <div className="m-2">
          <h1 className="text-[20px] md:text-[35px] text-white font-bold">
            Want to learn latest I.T skills
          </h1>
          <span className="text-white">
            Sign up to Our newsletter and stay up to date
          </span>
        </div>
        <div className="m-2">
          <input
            type="text"
            className="p-3 rounded-lg mr-6 text-slate-400 sm:w-full"
            placeholder="Email"
          />

          <button className="bg-black text-white font-semibold p-3 rounded-lg mt-2">
            Get Started
          </button>

          <br />
          <p className="text-white py-5">
            We care about the protection of your data. Read our
            <br /> Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NewsLetter;
