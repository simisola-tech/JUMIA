import React, { useState } from "react";
import "./Header.css";
import { IoPersonOutline } from "react-icons/io5";
import { IoMdHelpCircleOutline } from "react-icons/io";
import { MdOutlineShoppingCart } from "react-icons/md";

const Header = () => {
  return (
    <section>
      <div className="header1">
        <img src="https://ng.jumia.is/cms/0-5-TechWeek/2026/Brand-day/12-march-itel/BD_Desktop_top_strip.gif" alt="" />
      </div>
      <div className="header2">
        <div className="sell">Sell on Jumia</div>
        <div className="jumia">
          <h5>JUMIA</h5>
          <p>PAY</p>
          <p>DELIVERY</p>
        </div>
      </div>

      <div className="headerContainer3">
        <div className="header3">
        <div className="logo">
          <img src="https://i.postimg.cc/y832PDS2/jumia.png" alt="" />
        </div>
        <div className="search_folder">
          <input type="text" placeholder="Search Products, brands and categories"/>
          <button>Search</button>
          <p><IoPersonOutline />Account</p>
          <p><IoMdHelpCircleOutline />Help</p>
          <p><MdOutlineShoppingCart />cart</p>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Header;
