import { useContext, useState } from "react";
import "../../../index.css";
import { StoreContext } from "../../context/Context";

export default function Navbar() {
  const [sideOpen, setSideOpen] = useState(false);
  const { cartOpen, setCartOpen } = useContext(StoreContext);
  return (
    <div className="nav w-full flex justify-between items-center px-5 py-2">
      <div className="left-nav flex items-center relative gap-4 md:gap-0">
        <img
          onClick={() => setSideOpen(true)}
          src="./src/assets/images/icon-menu.svg"
          className="md:hidden"
        />
        <span className="font-bold text-3xl mr-8">sneakers</span>
        <div
          onClick={() => setSideOpen(false)}
          className={`bg-black h-screen w-full fixed left-0 bottom-0 z-5 opacity-50 md:hidden ${sideOpen ? "block" : "hidden"}`}
        ></div>
        <ul
          className={`flex flex-col md:flex-row md:gap-2 gap-4 lg:gap-5 fixed md:static bg-white md:bg-transparent p-8 md:p-0 h-screen md:h-full left-0 bottom-0 z-10 w-64 transition-all md:translate-x-0 ${sideOpen ? "translate-x-0" : "-translate-x-100"}`}
        >
          <li
            onClick={() => setSideOpen(false)}
            className="font-xl text-grayish-blue mb-4 md:hidden"
          >
            x
          </li>
          <li className="font-medium text-black">Collections</li>
          <li className="font-medium text-black">Men</li>
          <li className="font-medium text-black">Women</li>
          <li className="font-medium text-black">About</li>
          <li className="font-medium text-black">Contact</li>
        </ul>
      </div>

      <div className="right-div flex items-center gap-3">
        <img
          className="cursor-pointer"
          onClick={() => setCartOpen(!cartOpen)}
          src="./src/assets/images/icon-cart.svg"
        />
        <div className="profile-img">
          <img
            src="./src/assets/images/image-avatar.png"
            className="w-10 md:w-12"
          />
        </div>
      </div>
    </div>
  );
}
