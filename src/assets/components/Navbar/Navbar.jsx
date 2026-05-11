import React from "react";
import "../../../index.css";

export default function Navbar() {
  return (
    <div className="nav w-full flex justify-between items-center">
      <div className="left-nav flex items-center">
        <img
          src="./src/assets/images/icon-menu.svg"
          className="block md:hidden"
        />
        <span className="font-bold text-3xl mr-8">sneakers</span>
        <ul className="flex gap-5">
          <li className="font-medium text-grayish-blue">Collections</li>
          <li className="font-medium text-grayish-blue">Men</li>
          <li className="font-medium text-grayish-blue">Women</li>
          <li className="font-medium text-grayish-blue">About</li>
          <li className="font-medium text-grayish-blue">Contact</li>
        </ul>
      </div>

      <div className="right-div flex items-center gap-3">
        <img src="./src/assets/images/icon-cart.svg" />
        <div className="profile-img">
          <img src="./src/assets/images/image-avatar.png" className="w-16" />
        </div>
      </div>
    </div>
  );
}
