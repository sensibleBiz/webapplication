"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { AnimativeRightLeft } from "../ui/FadeAnimation";
import Link from "next/link";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoIosClose } from "react-icons/io";
import "./Header.scss";
import {
  CRM_LINK,
  POS_LOGIN_URL,
  SENSIBLE_CARE_URL,
  SENSIBLE_MOBILE_NO,
  USER_MANUAL_LINK,
  WhatsApp,
} from "../../utils/constant";
import { Button, MenuButton, MenuItem, MenuList } from "@chakra-ui/react";
import {
  Menu,
  MenuItemOption,
  MenuGroup,
  MenuOptionGroup,
  MenuDivider,
} from "@chakra-ui/react";
import { useSelector } from "react-redux";
import CartButton from "../CartButton";
import { Modal } from "antd";
import Enquiry from "../../app/home/Enquiry";
import { IoCall } from "react-icons/io5";

const Header = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductMenuOpen, setIsProductMenuOpen] = useState(
    pathname === "/home"
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const cartItems = useSelector((state) => state.cart.cartItems);

  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = () => {
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  // useEffect(() => {
  //   // Function to show the popup every 2-3 minutes
  //   const interval = setInterval(() => {
  //     setIsModalOpen(true);
  //   }, 600000); // Random interval between 2-3 minutes (in milliseconds)

  //   return () => clearInterval(interval); // Cleanup on component unmount
  // }, []);

  useEffect(() => {
    // Update isProductMenuOpen based on the current location
    setIsProductMenuOpen(pathname === "/home");
  }, [pathname]);

  // Remove Scroll of the body based on Mobile view menu condition
  // if (isMenuOpen === true) {
  //  if(document){
  //   document.body.classList.add("stop-scrolling");
  //  }
  // } else {
  //  if(document){
  //   document.body.classList.remove("stop-scrolling");
  //  }
  // }

  return (
    <div className="bg-white select-none drop-shadow-[0px_5px_8px_rgb(0,0,0,0.4)] sticky top-0 z-10">
      {/* //max-w-[1024] */}
      <div className="px-4 pb-[5px] pt-[10px] max-w-full mx-auto">
        <div className="relative flex items-center justify-between mx-[10%] max-[640px]:mx-[0%]">
          <span className="ml-2 text-xl font-bold tracking-wide uppercase max-[640px]:ml-0">
            <Link href="/home">
              <img
                src="/image/SC_FINAL_LOGO_TAGLINE_Primary_Color_Logo-01.jpg"
                alt="logo"
                className="w-[180px] max-[640px]:w-[150px] h-auto"
              />
            </Link>
          </span>
          <div className="flex">
            <ul className="text-[14px] k2d-light items-center hidden space-x-1 lg:flex text-nowrap">
              <li>
                <Link
                  href="/home"
                  className="focus:border-none focus:ring-0 font-bold tracking-wide transition-colors duration-200 hover:text-white hover:bg-black rounded-md px-4 py-[10px]"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/shop"
                  className="focus:border-none focus:ring-0 font-bold tracking-wide transition-colors duration-200 hover:text-white hover:bg-black rounded-md px-4 py-[10px]"
                >
                  Shop Product
                </Link>
              </li>

              <li>
                <Menu>
                  <MenuButton className="font-bold tracking-wide transition-colors duration-200 hover:text-white hover:bg-black rounded-md px-4 py-[7px]">
                    Our Services
                  </MenuButton>
                  <MenuList>
                    <MenuGroup title="">
                      <Link
                        href={"/products/parkingApp"}
                        className=" font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        <MenuItem>Park Sense</MenuItem>
                      </Link>
                      <Link
                        href={"/products/crm-software"}
                        className=" font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        <MenuItem>CRM</MenuItem>
                      </Link>
                      <Link
                        href={"/products/attendence-payroll"}
                        className=" font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        <MenuItem>Sensible Payroll</MenuItem>
                      </Link>
                      <Link
                        href={POS_LOGIN_URL}
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        <MenuItem>POS Login</MenuItem>
                      </Link>
                      <Link
                        href={SENSIBLE_CARE_URL}
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        <MenuItem>Sensible Care</MenuItem>
                      </Link>
                      <Link
                        href={USER_MANUAL_LINK}
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        <MenuItem>User Manual</MenuItem>
                      </Link>
                    </MenuGroup>
                  </MenuList>
                </Menu>
              </li>

              <li>
                <Menu>
                  <MenuButton className="font-bold tracking-wide transition-colors duration-200 hover:text-white hover:bg-black rounded-md px-4 py-[7px]">
                    Company
                  </MenuButton>
                  <MenuList>
                    <MenuGroup title="">
                      <Link
                        href="/contactus"
                        className=" font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        <MenuItem>Contact us</MenuItem>
                      </Link>

                      <Link
                        href="/aboutus"
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        <MenuItem>About Us</MenuItem>
                      </Link>
                      <Link
                        href="/blogs"
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        <MenuItem>Blogs</MenuItem>
                      </Link>
                      <Link
                        href="/gallery"
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        <MenuItem>Gallery</MenuItem>
                      </Link>
                          <Link
                        href="/download-center"
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        <MenuItem>Download Center</MenuItem>
                      </Link>
                    </MenuGroup>
                  </MenuList>
                </Menu>
              </li>

              <li>
                <Link
                  href="/shop/cart"
                  className="font-bold tracking-wide transition-colors duration-200 rounded-md px-4 py-[10px] mr-10 ml-15"
                >
                  <CartButton count={cartItems?.length} />
                </Link>
              </li>
            </ul>
            <ul className="items-center hidden space-x-8 lg:flex mx-4">
              <li>
                <button onClick={showModal}>
                  <span className="k2d-light inline-flex items-center justify-center h-8 px-4 font-medium tracking-wide text-white transition duration-200 rounded shadow-md bg-[#154275] focus:shadow-outline focus:outline-none gap-2">
                    <img src="/image/enquiry.png" alt="enquiry" />
                    Enquiry
                  </span>
                </button>
              </li>
            </ul>
          </div>

          <Modal
            open={isModalOpen}
            onOk={handleOk}
            onCancel={handleCancel}
            centered
            footer={null}
          >
            <Enquiry
              isShowEnquiry={false}
              showTextOnly={true}
              handleCancel={handleCancel}
            />
          </Modal>
          <div className="lg:hidden flex gap-5 items-center">
            <Link
              href="/shop/cart"
              className="font-bold tracking-wide transition-colors duration-200 rounded-md px-4 py-[10px]"
            >
              <CartButton count={cartItems?.length} />
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="k2d-light flex flex-col items-center justify-center p-2 font-medium text-[22px] tracking-wide text-black rounded shadow-md bg-[#e8ebf5] focus:shadow-outline focus:outline-none"
            >
              <RxHamburgerMenu />
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="absolute top-0 left-0 right-0 bottom-0 h-[130%] z-50 lg:hidden">
          <div
            className="p-5 bg-white border rounded shadow-sm min-h-screen bg-cover no-repeat"
            // style={{ backgroundColor: "url('image/bg-menu.webp')" }}
          >
            <div
              className="flex justify-end"
              onClick={() => setIsMenuOpen(false)}
            >
              <IoIosClose size={"35px"} />
            </div>
            <div>
              <AnimativeRightLeft>
                <nav>
                  <ul className="space-y-4 text-center font-medium text-xl text-gray-900 tracking-wide">
                    <li>
                      <Link href="/home" onClick={() => setIsMenuOpen(false)}>
                        Home
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/aboutus"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        About Us
                      </Link>
                    </li>
                    <li>
                      <Link href="/shop" onClick={() => setIsMenuOpen(false)}>
                        Shop Now
                      </Link>
                    </li>
                    <li>
                      <Link
                        onClick={() => setIsMenuOpen(false)}
                        href={"/products/sensible10"}
                        className=" font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        Sensible 10
                      </Link>
                    </li>
                    <li>
                      <Link
                        onClick={() => setIsMenuOpen(false)}
                        href={"/products/kiosk"}
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        Kiosk
                      </Link>
                    </li>
                    <li>
                      <Link
                        onClick={() => setIsMenuOpen(false)}
                        href={"/products/elitepro"}
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        Elite Pro
                      </Link>
                    </li>
                    <li>
                      <Link
                        onClick={() => setIsMenuOpen(false)}
                        href={"/products/sensiblePHI"}
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        Sensible PHI
                      </Link>
                    </li>
                    <li>
                      <Link
                        onClick={() => setIsMenuOpen(false)}
                        href={"/products/sensibleIMI"}
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        Sensible IMI
                      </Link>
                    </li>
                    <li>
                      <Link
                        onClick={() => setIsMenuOpen(false)}
                        href={"/products/sensibleRTP"}
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        Sensible RTP
                      </Link>
                    </li>
                    {/* <li>
                      <Link href="/plans" onClick={() => setIsMenuOpen(false)}>
                        Plans & pricing
                      </Link>
                    </li> */}
                    {/* <li className="flex justify-center">
                      <Menu>
                        <MenuButton className="tracking-wide transition-colors duration-200  rounded-md px-4 py-[7px]">
                          Products
                        </MenuButton>
                        <MenuList>
                          <MenuGroup title="">
                        
                          </MenuGroup>
                        </MenuList>
                      </Menu>
                      <span
                        onClick={() => {
                          setIsMenuOpen(false);
                          setIsProductMenuOpen(!isProductMenuOpen);
                        }}
                      >
                        Products
                      </span>
                    </li> */}
                    <li>
                      <Link
                        href={"/products/attendence-payroll"}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Sensible Payroll
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/contactus"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Book a Demo
                      </Link>
                    </li>

                    {/* <li>
                      <Link
                        href={CRM_LINK}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        CRM
                      </Link>
                    </li> */}

                    {/* <li>
                      <Link
                        href={USER_MANUAL_LINK}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        User Manual
                      </Link>
                    </li> */}
                    {/* <li>
                      <a
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                        href={"/assets/Sensible_Product_Catelogue.pdf"}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Download Brochure
                      </a>
                    </li> */}
                    <li>
                      <Link
                        href={SENSIBLE_CARE_URL}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Sensible Care
                      </Link>
                    </li>

                    <li>
                      <Link
                        href={POS_LOGIN_URL}
                        onClick={() => setIsMenuOpen(false)}
                        // className="focus:border-none focus:ring-0 font-bold tracking-wide transition-colors duration-200 hover:text-white hover:bg-black rounded-md px-4 py-[10px]"
                      >
                        POS Login
                      </Link>
                    </li>
                    <li>
                      <a
                        onClick={() => setIsMenuOpen(false)}
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                        href={"/assets/Sensible_Product_Catelogue.pdf"}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                      >
                        Product Brochure
                      </a>
                    </li>
                    <li>
                      <Link
                        onClick={() => setIsMenuOpen(false)}
                        href={USER_MANUAL_LINK}
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        Support & User Manual
                      </Link>
                    </li>
                    <li>
                      <Link
                        onClick={() => setIsMenuOpen(false)}
                        href={"/blogs"}
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        Blogs
                      </Link>
                    </li>
                    <li>
                      <Link
                        onClick={() => setIsMenuOpen(false)}
                        href={"/gallery"}
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        Gallery
                      </Link>
                    </li>
                      <li>
                      <Link
                        onClick={() => setIsMenuOpen(false)}
                        href={"/download-center"}
                        className="font-medium tracking-wide transition-colors duration-200 hover:text-gray-400"
                      >
                        Download Center
                      </Link>
                    </li>
                  </ul>
                </nav>
              </AnimativeRightLeft>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
