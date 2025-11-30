import { ReactTyped } from "react-typed";

const Banner = () => {
  return (
    <div>
      <div className="bg-[#2699fb] py-[100px]">
        <div className="max-w-[1240px] m-auto my-[90px] text-center ">
          <div className=" text-xl md:text-3xl font-bold md:p-[12px]">
            Learn With Us
          </div>
          <h2 className="text-white font-bold text-5xl  md:text-6xl md:p-[12px]">
            Grow With Us
          </h2>
          <div className=" text-[20px] md:text-5xl text-white font-bold mt-4 md:p-[12px]">
            Learn{" "}
            <ReactTyped
              className="pl-1"
              strings={[
                "Web Development",
                "Digital Marketing",
                "Ethical Hacking",
              ]}
              typeSpeed={100}
              loop={true}
              backSpeed={80}
            />
          </div>
          <button className="bg-black text-white font-semibold p-3 rounded-lg mt-8">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
