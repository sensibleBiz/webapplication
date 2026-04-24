"use client"
import { useState } from "react";
import { AnimativeBottomTop } from "../../components/ui/FadeAnimation";
import Enquiry from "../home/Enquiry";
import "./about.scss";

const AboutUs = () => {
  const [textVisible, setTextVisible] = useState(false);
  return (
    <>
      <div className="bg-[#DEDEDE] h-[150px] md:h-[300px] flex items-center justify-center">
        <span className="k2d-medium text-4xl md:text-6xl uppercase">
          About us
        </span>
      </div>
      <div className="max-w-[1024px] mx-auto px-4">
        <div className="grid grid-cols-1 xl:grid-cols-3 my-10">
          <div className="flex xl:hidden">
            <img
              className="w-full shadow-xl"
              src="/image/about/target.jpg"
              alt="about"
            />
          </div>
          <div className="text-justify xl:col-span-2 py-4">
            <AnimativeBottomTop>
              <h4 className="k2d-medium text-2xl sm:text-3xl underline mb-5">
                We Believe in Innovation & Excellence
              </h4>
              <p className="k2d-regular leading-9 mb-2 text-lg">
              Sensible Connect Solution Pvt. Ltd brings over a decade of experience in providing comprehensive business software solutions and POS hardware to various industries. Our dedicated team of developers and researchers ensures that your business reaps the maximum benefits from our offerings.
              </p>
              <p className="k2d-regular leading-9 text-lg">
              At Sensible Connect Solution Pvt. Ltd, the customer is at the heart of everything we do. We recognize the importance of delivering solutions that precisely meet our clients needs. Our method involves establishing a well-defined framework to identify requirements, develop solutions, and deliver them cost-effectively and on time. Each solution undergoes rigorous quality control to identify any faults and areas for improvement. This commitment to excellence allows us to confidently assert that we offer only the best to give your business a competitive advantage.
              </p>
            </AnimativeBottomTop>
          </div>
          <div className="relative mx-5 items-center hidden xl:flex">
            {/* <img
              className="-translate-y-10 translate-x-20 xl:translate-x-10 w-full"
              src="/image/about/mask_1.svg"
              alt="mask"
            /> */}
            <img
              className="absolute top-[45px] xl:top-[80px] -right-5 xl:right-0 w-[90%] h-[300px] shadow-xl rounded-2xl"
              src="/image/about/target.jpg"
              alt="about"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-3 my-5">
          <div>
            <img
              // className="w-[50%] m-auto xl:w-full shadow-xl"
              className="w-[170px] h-[170px] m-auto"
              src="/image/about/SC_Final_logo-12.png"
              alt="about"
            />
          </div>
          <div className="xl:col-span-2 text-justify py-4 xl:py-0 ml-0 xl:ml-5">
            <AnimativeBottomTop>
              <h4 className="k2d-medium text-2xl sm:text-3xl underline mb-5">
                About Sensible Connect
              </h4>
              <p className="k2d-regular leading-9 text-lg">
              At Sensible Connect, we are dedicated to revolutionizing retail technology with our innovative hardware solutions. We prioritize quality assurance, ensuring that each product meets the highest standards of reliability and performance. Our focus on cost-effectiveness allows businesses of all sizes to access advanced technology without overspending. As a solutions provider, we collaborate closely with our clients to understand their unique needs and customize our offerings accordingly. Whether it&aposs POS machines, thermal printers, barcode printers, kiosk machines, or digital signage, we tailor our solutions to fit your specific requirements.
              </p>
              <div className="mt-2 md:mt-5">
                <button
                  onClick={(e) => setTextVisible(!textVisible)}
                  className="w-fit text-xs tracking-[2px] k2d-light border border-black bg-white text-black rounded-md py-2 px-4"
                >
                  Read {textVisible ? "Less" : "More"}
                </button>
              </div>
            </AnimativeBottomTop>
          </div>
        </div>
        <div
          className={`pt-0 overflow-hidden transition-[max-height] duration-500 ease-in ${
            textVisible ? "max-h-[1000px]" : "max-h-0"
          }`}
        >
          {textVisible ? (
            <p className="text-justify k2d-regular leading-9 text-lg">
             However, our commitment goes beyond delivering high-quality products. At Sensible | POS, we believe in providing exceptional customer service and technical support to ensure our customer &apos success. By partnering with us, businesses can be confident that they are not just investing in hardware, but also in a company dedicated to their growth and prosperity. Join us in revolutionizing the retail landscape and creating a more efficient and seamless shopping experience.
            </p>
          ) : null}
        </div>
        <div className="py-5">
          <div className="text-center py-16">
            <AnimativeBottomTop>
              <h4 className="k2d-medium text-4xl">Why Choose Sensible Connect</h4>
              <p className="k2d-regular text-base mt-5">
              Choose Sensible Connect for unparalleled reliability, superior performance, and unmatched customer service. Elevate your business with our innovative hardware solutions designed for seamless operations and enhanced efficiency.
              </p>
            </AnimativeBottomTop>
          </div>
        </div>
      </div>
      <div className="bg-[#F0FCFF] py-8 lg:py-20">
        <div className="max-w-[1024px] m-auto text-center">
          <AnimativeBottomTop>
            <h4 className="k2d-medium text-4xl mb-5">Our Vision</h4>
            <p className="k2d-regular mb-10">
            To empower 1+Lakh retailers by 2026.
            </p>
          </AnimativeBottomTop>
          <AnimativeBottomTop>
            <h4 className="k2d-medium text-4xl mb-5">Our Mission</h4>
            <p className="k2d-regular mb-10 max-[640px]:px-5">
              Disruptive Innovation for delivering exceptional value to our customers, ensuring customer delight in its true sense.
            </p>
          </AnimativeBottomTop>
        </div>
      </div>
      {/* <OurTeam/> */}
      {/* Enquiry form */}
      <Enquiry />
    </>
  );
};
export default AboutUs;
