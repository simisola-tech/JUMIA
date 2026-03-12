import "./Hero.css";
import { LuChevronLeft } from "react-icons/lu";
import { BiSolidChevronRight } from "react-icons/bi";
import { useState } from "react";
import { GiCookingPot } from "react-icons/gi";
import { GiSmartphone } from "react-icons/gi";
import { GiLipstick } from "react-icons/gi";
import { GoHome } from "react-icons/go";
import { PiTelevisionSimple } from "react-icons/pi";
import { PiShirtFoldedLight } from "react-icons/pi";
import { CiApple } from "react-icons/ci";
import { HiOutlineComputerDesktop } from "react-icons/hi2";
import { PiBabyLight } from "react-icons/pi";
import { LuGamepad2 } from "react-icons/lu";
import { CiMusicNote1 } from "react-icons/ci";
import { MdDevicesOther } from "react-icons/md";


const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slides, setSlides] = useState([
    "https://ng.jumia.is/cms/0-1-weekly-cps/0-2026/Awoof-of-the-month/0-3-March/712x384.jpg",
    "https://ng.jumia.is/cms/0-5-TechWeek/2026/Live-now/Artboard-1.gif",
    "https://ng.jumia.is/cms/0-5-TechWeek/2026/Brand-day/11-march-skyrun/712x384_1.png",
    "https://ng.jumia.is/cms/0-5-TechWeek/2026/CPR/explosion-day/Teasing/Artboard-1.jpg",
    "https://ng.jumia.is/cms/0-5-TechWeek/2026/Initiatives/Guessproduct-main/Live/Artboard-1-1.gif",
  ]);

  const nextSlide = () => {
    setCurrentSlide(currentSlide + 1);
    if (currentSlide === slides.length - 1) {
      setCurrentSlide(0);
    }
  };
  const prevSlide = () => {
    if (currentSlide === 0) {
      setCurrentSlide(slides.length - 1);
    } else if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    } else {
      setCurrentSlide(0);
    }
  };
  return (
    <div className="heroContainer">
      <div className='left'>
        <ul>
          <li><GiCookingPot />Appliances</li>
          <li><GiSmartphone />Phones and Tablets</li>
          <li><GiLipstick />Health & Beauty</li>
          <li><GoHome />Home & Office</li>
          <li><PiTelevisionSimple />Electronics</li>
          <li><PiShirtFoldedLight />Fashion</li>
          <li><CiApple />SuperMarket</li>
          <li><HiOutlineComputerDesktop />Computing</li>
          <li><PiBabyLight />Baby Products</li>
          <li><LuGamepad2 />Games</li>
          <li><CiMusicNote1 />Musical Instruments</li>
          <li><MdDevicesOther />Other categories</li>
        </ul>
       </div>
      <div className="middle">
        <button className="previous" onClick={prevSlide}>
          <LuChevronLeft style={{ fontSize: "30px" }} />
        </button>
        <img src={slides[currentSlide]} alt="" />
        <button className="next" onClick={nextSlide}>
          <BiSolidChevronRight style={{ fontSize: "30px" }} />
        </button>
      </div>
      <div className="right">
        <p> CALL TO ORDER 02018883300, 0700-600-0000</p>
        <p>Sell on Jumia </p>
        <p>Send Your Packages </p>
        <img
          src="https://ng.jumia.is/cms/0-1-initiatives/jforce/2025/JFORCE-2.gif"
          alt=""
        />
      </div>
    </div>
  );
};

export default Hero;