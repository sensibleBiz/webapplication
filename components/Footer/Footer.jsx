import React from 'react'
import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaWhatsapp,
  } from "react-icons/fa";
import Link from 'next/link';
import { SENSIBLE_MOBILE_NO } from '@/utils/constant';
const Footer = () => {
  const date=new Date()
  const year=date.getFullYear()
  const color="#db2d2d"
    return (
        <footer className="footer-bg pt-4">
          {/* #212121 */}
          <div className="footer-bg py-4">  
            <div className="max-w-[1024px] px-4 mx-auto">
              <div className="flex flex-wrap justify-between">
                <div className="flex flex-wrap gap-x-20">
                  <div className="px-4 my-4 w-full sm:w-auto">
                    <div>
                      <h2 className="k2d-medium inline-block text-2xl pb-4 mb-4 border-b-4 border-white text-white">
                        Instant links
                      </h2>
                    </div>
                    {/* #39c5f0 */}
                    <ul className="k2d-light space-y-3 text-[#89b1ee]">
                      {/* <li>
                        <Link href="/aboutus">About Us</Link>
                      </li>
                      <li>
                        <Link href="/contactus">Contact Us</Link>
                      </li> */}
                      {/* <li>
                        <Link href="/home">Privacy Policy</Link>
                      </li> */}
                     
                      <li>
                        <Link href="https://play.google.com/store/apps/details?id=com.sensible.posibill" target='_blank'>SConnectPos App</Link>
                      </li>
                      <li>
                      <Link href="https://play.google.com/store/apps/details?id=com.sensible.sconnect" target='_blank'>Sensible Biz(Andriod)</Link>
                      </li>
                      <li>
                      <Link href="https://apps.apple.com/in/app/sensiblebiz-2-0/id6447499311" target='_blank'>Sensible Biz(IOS)</Link>
                      </li>
                      <li>
                      <Link href="https://play.google.com/store/apps/details?id=com.sensibleconnect.sensiblebizpos" target='_blank'>SensibleBiz POS 2.0</Link>
                      </li>
                      <li>
                      <Link href="https://play.google.com/store/apps/details?id=com.sensibleconnect.sensiblebizpro" target='_blank'>Sensible Biz Pro</Link>
                      </li>
                
                      <li>
                        <Link href="/terms-conditions">Terms & Conditions</Link>
                      </li>
                      <li>
                        <Link href="/privacy-policy">Privacy Policy</Link>
                      </li>
                      <li>
                        <Link href="/shipping-policy">Shipping Policy</Link>
                      </li>
                       <li>
                        <Link href="/return-policy">Cancellation & Return/Refund Policy</Link>
                      </li>

                    </ul>
                  </div>
                  <div className="px-4 my-4 w-full sm:w-auto">
                    <div>
                      <h2 className="k2d-medium inline-block text-2xl pb-4 mb-4 border-b-4 border-white text-white">
                        Products
                      </h2>
                    </div>
                    <ul className="k2d-light space-y-3 text-[#89b1ee]">
                    {/* #33b9d1 */}
                    <li>
                      <a
                        href={"/assets/Sensible_Product_Catelogue.pdf"}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                      >
                        Product Brochure
                      </a>
                      </li>
                      <li>
                        <Link href="/products/kiosk">Self Service Kiosks</Link>
                      </li>
                      {/* <li>
                        <Link href="/home">Digital Signages</Link>
                      </li> */}
                      <li>
                        <Link href="/products/sensible10">POS Machines</Link>
                      </li>
                      <li>
                        <Link href="/products/sensiblePHI">Windows POS</Link>
                      </li>
                      <li>
                        <Link href="/products/sensibleIMI">Sensible IMI</Link>
                      </li>
                      {/* <li>
                        <Link href="/products/sensibleRTP">Sensible RTP</Link>
                      </li> */}
                      <li>
                        <Link href="/products/sensibleDualPos">Sensible Dual Display</Link>
                      </li>
                      {/* <li>
                        <Link href="/home">
                          Thermal Printers
                        </Link>
                      </li>
                      <li>
                        <Link href="/home">
                          Barcode Printers
                        </Link>
                      </li>
                      <li>
                        <Link href="/home">
                          Barcode Scanners
                        </Link>
                      </li> */}
                      {/* <li>
                        <Link href="/home">
                          Cash Counting Machines
                        </Link>
                      </li>
                      <li>
                        <Link href="/home">Cash Drawers</Link>
                      </li> */}
                    </ul>
                  </div>
                </div>
                <div className="px-4 sm:pt-[2%] my-4 w-full sm:w-auto ">
                  <div>
                    <img
                      className="sm:m-auto"
                      src="/image/SC_Final_logo-03.png"
                      alt="logo"
                      width={180} height={180} 
                    />
                  </div>
                  <div className="flex space-x-6 mt-4">
                    <Link
                      href="https://www.facebook.com/sensibleconnect"
                      target="_blank"
                    >
                      {/* #0084FF */}
                      <FaFacebookF size={"25px"} color="#FFFFFF" />
                    </Link>
                    <Link
                      href="https://www.instagram.com/sensibleconnect/"
                      target="_blank"
                    >
                      <FaInstagram size={"25px"} color="#F3188D" />
                    </Link>
                    <Link
                      href=
                        "https://www.youtube.com/@SensibleConnectSolutionsPvtLtd"
                      
                      target="_blank"
                    >
                      <FaYoutube size={"25px"} color="#FF0000" />
                    </Link>
                    <Link
                    href={`https://wa.me/${SENSIBLE_MOBILE_NO}`}
                      target="_blank"
                    >
                      <FaWhatsapp size={"25px"} color="#83F588" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* 22#6a96f5-- */}
          <div className="bg-[#000000] py-4 text-[#89b1ee]">
            <div className="container mx-auto px-4">
              <div className="flex justify-center">
                <div className="k2d-light px-4 w-full text-center sm:w-auto sm:text-left">
                  {`Copyright © ${year} Sensible Connect Solution Pvt Ltd All Rights Reserved.`}
                {/* <span className="text-black">Ravi Dhamne</span> */}
                </div>
              </div>
            </div>
          </div>
        </footer>
      );
}

export default Footer






 

  