import { IoMenu } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import { useState } from "react";

const Header = () => {
  const [toggle, settoggle] = useState(false);

  return (
    <>
      <div className="bg-[#2699fb] p-4">
        <div className="max-w-[1240px] mx-auto py-[15px]  flex justify-between items-center">
          <div className="text-3xl font-bold">WSCube Tech</div>

          {toggle ? (
            <IoMdClose
              onClick={() => {
                settoggle(!toggle);
              }}
              className="text-white md:hidden block"
              size={"25px"}
            />
          ) : (
            <IoMenu
              onClick={() => {
                settoggle(!toggle);
              }}
              className="text-white md:hidden block"
              size={"25px"}
            />
          )}

          {/* Menu */}

          <ul className=" text-white hidden md:flex gap-5">
            <li>Home</li>
            <li>About</li>
            <li>Resource</li>
            <li>About</li>
            <li>Contact</li>
          </ul>

          {/* Menu End */}

          {/* Responsive Menu */}

          <ul
            className={`text-white md:hidden fixed bg-black  top-[98px] w-full h-screen left-[-100%] ${
              toggle ? "left-[0]" : "left-[-100%]"
            } `}
          >
            <li className="p-5">Home</li>
            <li className="p-5">About</li>
            <li className="p-5">Resource</li>
            <li className="p-5">About</li>
            <li className="p-5">Contact</li>
          </ul>

          {/* Responsive Menu End */}
        </div>
      </div>
    </>
  );
};

export default Header;
