"use client";

import React, { useState } from "react";
import Devices from "./sensible10.json";
import { AnimativeLeftRight } from "../../../components/ui/FadeAnimation";
import Link from "next/link";
import { TypeAnimation } from "react-type-animation";
import {
  Table,
  Tbody,
  Tr,
  Td,
  TableContainer,
} from "@chakra-ui/react";
import SensibleTenReadMore from "./SensibleTenReadMore";

const SensibleTenCompo = () => {
    const [currentId, setCurrentId] = useState(1);
     const [showMore,setShowMore] = useState(false);
  const currentProduct = Devices?.details.find(
    (product) => product.id === currentId
  );



  return (
    <div>
      <div className="bg-[#eeeaea]">
        <div className="flex flex-col-reverse lg:flex-row py-16 lg:py-28 max-w-[1024px] mx-auto">
          <div className="w-auto lg:w-[35%] text-center lg:text-start self-center pt-10 lg:pt-0">
            <div className="k2d-semibold w-auto lg:w-[400px] text-[1.5rem] lg:text-[3rem] xl:text-6xl leading-8 lg:leading-[50px] xl:leading-[60px]">
              <AnimativeLeftRight>Sensible 10 PRO</AnimativeLeftRight>
            </div>
            <div className="k2d-light text-xl md:text-3xl leading-5 lg:leading-[43px] mt-4 lg:mt-8">
              <AnimativeLeftRight>
                <TypeAnimation
                  sequence={[
                    "What You Get",
                    2000,
                    "POS", // Types 'One'
                    2000, // Waits 1s
                    "In Built Printer", // Deletes 'One' and types 'Two'
                    2000, // Waits 2s
                    "Mobile App", // Types 'Three' without deleting 'Two'
                    2000,
                    "",
                  ]}
                  wrapper="span"
                  cursor={true}
                  repeat={Infinity}
                  style={{ display: "inline-block" }}
                />
                <div className="mt-4 md:mt-8">
                  <button className="tracking-[2px] w-fit text-base k2d-light border border-[#154275] bg-[#154275] text-white rounded-lg py-2 px-4">
                    {/* <a herf="/assets/Sensible10.pdf" target="_blank" download> Download Brochure</a> */}
                    <a
                      href={"/assets/Sensible10.pdf"}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                    >
                      Download Brochure
                    </a>
                  </button>
                </div>
              </AnimativeLeftRight>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <img
              className="w-[75%]"
              src="/image/products/Sensible_10.png"
              alt="pos_machine"
            />
          </div>
        </div>
      </div>
      <div className="max-w-[1024px] m-auto px-4">
        <div className="mb-10 mt-10 flex flex-wrap gap-10 justify-center">
          {currentProduct?.specs?.map((spec, index) => {
            return (
              <div
                key={index}
                className="w-[40%] sm:w-52 sm:h-60 rounded-xl overflow-hidden shadow-[rgba(50,50,93,0.25)_0px_6px_12px_-2px,_rgba(0,0,0,0.3)_0px_3px_7px_-3px] hover:shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)] transform-all duration-300"
              >
                <div className="bg-[#eeeaea] flex flex-col justify-center h-24 sm:h-28 items-center">
                  <img className="h-12" src={`${spec.image}`} alt="spec_01" />
                  {/* <IoMdTabletLandscape/> #F3F3F3*/}
                  {/* <BsFillUsbFill /> */}
                  {/* <span>{spec.item}</span> */}
                </div>
                <div className="bg-white p-5 flex items-center justify-center text-center font-bold h-28">
                  {spec.name}
                </div>
              </div>
            );
          })}
        </div>
        <div>
          <div className="k2d-medium bg-[#154275] text-white text-left py-2 px-6 mb-2 font-semibold text-lg sm:text-2xl">
            Hardware Features
          </div>
          <TableContainer>
            <Table variant="striped" colorScheme="white">
              <Tbody>
                {Object.entries(currentProduct.design).map(([key, value]) => (
                  <Tr key={key}>
                    <Td className="text-wrap text-start font-bold align-top text-base sm:text-xl text-[#154275]">
                      <div className="leading-8 flex flex-row gap-1">
                        {/* <IoMdArrowDroprightCircle/> */}
                        {key}
                      </div>
                    </Td>
                    <Td className="w-[70%] text-base text-wrap pl-4 sm:pl-36 align-top  sm:text-xl">
                      <span className="leading-8">{value}</span>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </TableContainer>

        
        </div>
        <div>
          <div className="k2d-medium mt-10 bg-[#154275] text-white text-left py-2 px-6 mb-2 font-semibold text-lg sm:text-2xl">
            Software Features
          </div>

          <TableContainer>
            <Table variant="striped" colorScheme="white">
              <Tbody>
              {Object.entries(currentProduct.optional).map(([key, value]) => (
                  <Tr key={key} className="w-[40%]">
                    <Td className="text-base text-wrap pl-4 sm:pl-36 align-top font-bold sm:text-xl text-[#154275]">
                    
                        {/* <IoMdArrowDroprightCircle/> */}
                        {key}
                     
                    </Td>
                    <Td className="w-[70%] text-base text-wrap sm:pl-36 align-top  sm:text-xl">
                      {value}
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </TableContainer>





          
        </div>

          <div className="mt-10 flex justify-center" >
        <button
        onClick={()=>setShowMore(!showMore)}
              className="mt-5 p-2 rounded-md text-white bg-[#154275]"
            >
            { !showMore ? "Read More":"Show Less"}
            </button>
        </div>
        {showMore && <SensibleTenReadMore/>}

      </div>
   
      <div className="bg-[#eeeaea] mt-10">
        <div className="flex flex-col lg:flex-row py-14 sm:py-18 max-w-[1024px] mx-auto">
          <div className="flex justify-center">
            <img
              className="w-[35%]"
              src="/image/products/Sensible_10.png"
              alt="pos_machine"
            />
          </div>
          <div className="text-center lg:text-nowrap self-center pt-10 lg:pt-0">
            <h1 className="text-2xl md:text-4xl">
              Let us help <br />
              you with a Demo.
            </h1>
            <button
              className="mt-5 p-2 rounded-md text-white bg-[#154275]"
            >
             <Link href={"/contactus#enquiry"}> Book Free Demo</Link>
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}

export default SensibleTenCompo