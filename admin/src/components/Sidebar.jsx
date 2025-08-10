import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const Sidebar = () => {
  const base =
    "inline-flex items-center gap-3 border border-gray-200 border-r-0 px-3 py-2 rounded-l w-48 sm:w-56 text-gray-700 hover:bg-gray-50 active:bg-pink-100/60 active:border-pink-200 transition-colors";
  const active = "bg-pink-100/60 border-pink-200";

  return (
    <div className="w-fit min-h-screen border-r border-gray-200">
      <div className="flex flex-col items-end gap-2 pt-4 pl-2 pr-0 text-[15px]">
        <NavLink
          className={({ isActive }) => `${base} ${isActive ? active : ""}`}
          to="/add"
        >
          <img className="w-5 h-5" src={assets.add_icon} alt="Add Items" />
          <p>Add Items</p>
        </NavLink>

        <NavLink
          className={({ isActive }) => `${base} ${isActive ? active : ""}`}
          to="/list"
        >
          <img className="w-5 h-5" src={assets.order_icon} alt="List Items" />
          <p>List Items</p>
        </NavLink>

        <NavLink
          className={({ isActive }) => `${base} ${isActive ? active : ""}`}
          to="/orders"
        >
          <img className="w-5 h-5" src={assets.order_icon} alt="Orders" />
          <p>Orders</p>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
