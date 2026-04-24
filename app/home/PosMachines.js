"use client";
import { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";
const PosMachines = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView();

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);
  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial="hidden"
      transition={{ duration: 0.5 }}
      variants={{
        visible: { opacity: 1, y: 0 },
        hidden: { opacity: 0, y: 100 },
      }}
    >
      <div className="m-auto max-w-[80%]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Link href={"/home"}>
            <div className="relative group cursor-pointer mx-4 my-2 sm:mx-0 sm:my-0">

            <img
            className="w-full flex md:hidden"
            src="/image/home/POS_PHI_Mobile.jpg" //Mobile View Image
            alt="pos-PHI-banner"
          />
          <img
            className="w-full hidden md:flex"
            src="/image/home/home-grid-01.jpg"
            alt="POS-PHI-banner"
          />
              {/* <img
                className="w-f  ull"
                src="/image/home/home-grid-01.jpg"
                alt="pos-machine"
              /> */}
              <span className="k2d-bold absolute top-14 left-0 text-[36px] lg:text-[36px] sm:text-[27px] leading-5 sm:leading-[25px] xl:leading-[40px] px-5 py-5">
                Sensible PHI <br /> <span className="k2d-medium text-[24px]">Windows | 15.6 inch Touch Screen</span>
              </span>
              <div className="group">
                <div className="flex transition-opacity duration-500 ease-in-out delay-100 group-hover:opacity-100 group-hover:visible opacity-0 invisible absolute top-0 bottom-0 left-0 right-0 w-full">
                  <div className="absolute bottom-0 left-0 right-0 top-0 bg-black opacity-50 backdrop-filter backdrop-blur-lg h-full w-full" />
                  <div className="k2d-light opacity-100 m-auto relative z-10 text-white text-center text-[11px] lg:text-xl leading-5 lg:leading-8">
                    Ensuring accuracy and efficiency in financial <br />
                    transactions. Streamlining cash handling processes
                    <div className="mt-2 md:mt-5">
                      <button className="w-[70px] tracking-[2px] sm:w-36 k2d-light border border-white bg-white text-black shadow-xl rounded-md py-1 md:py-2 text-[8px] sm:text-xl">
                        Read More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>
          <Link href={"/home"}>
            <div className="relative group cursor-pointer mx-4 my-2 sm:mx-0 sm:my-0">
              <img
                className="w-full"
                src="/image/home/home-grid-02.jpg"
                alt="pos-machine"
              />
              <span className="k2d-bold absolute top-0 left-0 text-[36px] lg:text-[36px] sm:text-[27px] leading-5 sm:leading-[25px] xl:leading-[40px] px-5 py-5">
                  Sensible PHI <br />
                  <span className="k2d-medium text-[24px]">Android | 15.6 inch Touch Screen</span>
                  
              </span>
              <div className="group">
                <div className="flex transition-opacity duration-500 ease-in-out delay-100 group-hover:opacity-100 group-hover:visible opacity-0 invisible absolute top-0 bottom-0 left-0 right-0 w-full">
                  <div className="absolute bottom-0 left-0 right-0 top-0 bg-black opacity-50 backdrop-filter backdrop-blur-lg h-full w-full" />
                  <div className="k2d-light opacity-100 m-auto relative z-10 text-white text-center text-[11px] lg:text-xl leading-5 lg:leading-8">
                    Ensuring accuracy and efficiency in financial <br />
                    transactions. Streamlining cash handling processes
                    <div className="mt-2 md:mt-5">
                      <button className="w-[70px] tracking-[2px] sm:w-36 k2d-light border border-white bg-white text-black shadow-xl rounded-md py-1 md:py-2 text-[8px] sm:text-xl">
                        Read More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default PosMachines;
