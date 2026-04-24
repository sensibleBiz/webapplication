"use client";
import { useState,useEffect } from "react";
import { BiLogoInstagramAlt } from "react-icons/bi";
import { LuPhoneCall } from "react-icons/lu";
import {
  FaHome,
  FaEnvelope,
  FaFacebook,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
import { IoShareSocialOutline } from "react-icons/io5";
import { useForm } from "react-hook-form";
import Alert from "@mui/material/Alert";
import Link from "next/link";
import axios from "axios";
import { API_LINK, SENSIBLE_MOBILE_NO } from "../../utils/constant";





const ContactUs = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
      } = useForm();
    
      const [isChecked, setIsChecked] = useState(false);
      const [isLoading, setIsLoading] = useState(false);
      const [showAlert, setShowAlert] = useState(false);
      const [coordinates, setCoordinates] = useState({ latitude: null, longitude: null });
    

      useEffect(()=>{
        navigator.geolocation.getCurrentPosition(
           (position) => {
             const { latitude, longitude } =position?.coords;
            //  console.log(position.coords.longitude,position.coords.latitude)
             setCoordinates({ latitude, longitude });
            }
        );
    },[])





      const onSubmit = async (data) => {
        setIsLoading(true);
        
        // console.log(data);
    
    
        try {
          const formData={
            name:data?.firstName+" "+data?.lastName,
            mobile: "+91"+data?.phoneNumber,
            requirement: data?.Message,
            city: "",
            state: "",
            area: "",
            email: data?.email,
            latitude:coordinates?.latitude,
            longitude:coordinates?.longitude
          };
          console.log(formData)
          const response = await axios.post(API_LINK, formData);
          console.log('Response Data:', response?.data);
          if(response.status==200){
            setShowAlert(true)
            setIsLoading(false);
            reset()
          }
          setIsLoading(false);
        } catch (e) {
          setIsLoading(false);
          alert("Something Went Wrong ..please try again")
          console.error("Error adding document: ", e);
        }
      };
    return (
      <>
        <div className="bg-[#DEDEDE] h-[150px] md:h-[300px] flex items-center justify-center">
          <span className="k2d-medium text-4xl md:text-6xl uppercase">
            Contact Us
          </span>
        </div>
        <section className="max-w-[1024px] m-auto px-4 py-5">
          <div className="container">
            <div className="-mx-4 flex flex-wrap lg:justify-between">
              <div className="w-full px-4 lg:w-1/2 xl:w-6/12">
                <div className="mb-12 max-w-[570px] lg:mb-0">
                  <h2 className="mb-6 text-[32px] font-bold uppercase sm:text-[40px] lg:text-[36px] xl:text-[40px]">
                    GET IN TOUCH WITH US
                  </h2>
                  <p className="mb-9 text-base leading-relaxed ">
                    Feel free to reach out to us for inquiries, support, or
                    collaboration opportunities.
                  </p>
                  <div className="mb-8 flex w-full sm:w-[410px]">
                    <div className="mr-6 flex h-[40px] w-full max-w-[40px] items-center justify-center overflow-hidden rounded-sm bg-[#154275] text-white">
                      <FaHome size={"30px"} />
                    </div>
                    <div className="w-full">
                      <h4 className="mb-1 text-xl font-bold">Our Location</h4>
                      <p className="text-base">
                      4, Anand Complex, Paud Rd,opposite Kinara Hotel{" "}
                        <br className="hidden sm:block" />  Near Vanaz Factory,Vrindavan Colony,Alkapuri Society,
                        <br className="hidden sm:block" /> Kothrud, Pune, Maharashtra 411038
                      </p>
                    </div>
                  </div>
  
                  <div className="mb-8 flex w-full max-w-[370px]">
                    <div className="mr-6 flex h-[40px] w-full max-w-[40px] items-center justify-center overflow-hidden rounded-sm bg-[#154275] text-white">
                      <LuPhoneCall size={"30px"} />
                    </div>
                    <div className="w-full">
                      <h4 className="mb-1 text-xl font-bold">Phone Number</h4>
                      <p className="text-base">
                        {" (Hardware Support)"} <br />  +91 86696 95222 <br />{" (Software Support)"}<br />+91 86696 95333 / +91 92255 32601 <br />{" (Sale/Enquiry)"}<br /> +91 86696 95444 / +91 92255 32604 / +91 08048 250488
                      </p>
                    </div>
                  </div>
  
                  <div className="mb-8 flex w-full max-w-[370px]">
                    <div className="mr-6 flex h-[40px] w-full max-w-[40px] items-center justify-center overflow-hidden rounded-sm bg-[#154275] text-white">
                      <FaEnvelope size={"30px"} />
                    </div>
                    <div className="w-full">
                      <h4 className="mb-1 text-xl font-bold">Email Address</h4>
                      <p className="text-base">info@sensibleconnect.com</p>
                    </div>
                  </div>
                  <div className="mb-8 flex w-full max-w-[370px]">
                    <div className="mr-6 flex h-[40px] w-full max-w-[40px] items-center justify-center overflow-hidden rounded-sm bg-[#154275] text-white">
                      <IoShareSocialOutline size={"30px"} />
                    </div>
                    <div className="w-full">
                      <h4 className="mb-1 text-xl font-bold">Social Media</h4>
                      <span className="inline-flex gap-5">
                        <Link
                           href="https://www.facebook.com/share/1Di78QbD8X/"
                          target="_blank"
                        >
                          <FaFacebook size={"25px"} />
                        </Link>
                        <Link
                          href="https://www.instagram.com/sensible_connect_solutions?igsh=NjFkMjVxbG1uYXRj"
                          target="_blank"
                        >
                          <BiLogoInstagramAlt size={"25px"} />
                        </Link>
                        <Link
                          href=
                        "https://youtube.com/@sensibleconnectsolutionspvtltd?si=QEOOPj6XUZ2qVFN7"
                          target="_blank"
                        >
                          <FaYoutube size={"25px"} />
                        </Link>
                        <Link
                          href={`https://wa.me/${SENSIBLE_MOBILE_NO}`}
                          target="_blank"
                        >
                          <FaWhatsapp size={"25px"} />
                        </Link>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full px-4 lg:w-1/2 xl:w-5/12 content-center">
                <div className="relative rounded-lg bg-white p-4 shadow-[rgba(50,50,93,0.25)_0px_6px_12px_-2px,_rgba(0,0,0,0.3)_0px_3px_7px_-3px]">
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-2 w-full">
                      <label className="mb-2 block text-base font-medium">
                        First Name
                      </label>
                      <input
                        {...register("firstName", { required: true })}
                        type="text"
                        placeholder="First Name"
                        className="w-full k2d-light rounded-md border bg-[#EEEEEE] py-3 px-6 text-base font-medium outline-none shadow-md"
                      />
                      {errors.firstName?.type === "required" && (
                        <p className="ml-2 text-red-600" role="alert">
                          First name is required
                        </p>
                      )}
                    </div>
                    <div className="mb-2 w-full">
                      <label className="mb-2 block text-base font-medium">
                        Last Name
                      </label>
                      <input
                        type="text"
                        {...register("lastName", { required: true })}
                        placeholder="Last Name"
                        className="w-full k2d-light rounded-md border bg-[#EEEEEE] py-3 px-6 text-base font-medium outline-none shadow-md"
                      />
                      {errors.lastName?.type === "required" && (
                        <p className="ml-2 text-red-600" role="alert">
                          Last name is required
                        </p>
                      )}
                    </div>
                    <div className="mb-2 w-full">
                      <label className="mb-2 block text-base font-medium">
                        Email
                      </label>
                      <input
                        {...register("email", { required: true })}
                        type="email"
                        placeholder="Email Address"
                        className="w-full k2d-light rounded-md border bg-[#EEEEEE] py-3 px-6 text-base font-medium outline-none shadow-md"
                      />
                      {errors.email?.type === "required" && (
                        <p className="ml-2 text-red-600" role="alert">
                          Enter valid email
                        </p>
                      )}
                    </div>
                    <div className="mb-2 w-full">
                      <label className="mb-2 block text-base font-medium">
                        Phone Number
                      </label>
                      <input
                        {...register("phoneNumber", {
                          required: "Phone number is required",
                          pattern: {
                            value: /^[0-9]*$/,
                            message: "Please enter a valid phone number",
                          },
                        })}
                        type="text"
                        placeholder="Phone Number"
                        className="w-full k2d-light rounded-md border bg-[#EEEEEE] py-3 px-6 text-base font-medium outline-none shadow-md"
                      />
                      {errors.phoneNumber && (
                        <p className="ml-2 text-red-600">
                          {errors.phoneNumber.message}
                        </p>
                      )}
                    </div>
                    <div className="k2d-medium mb-2">
                      <label className="mb-3 block text-base font-medium">
                        Enter Your Message
                      </label>
                      <textarea
                        {...register("Message", {
                          required: "Enter your enquiry",
                          // minLength: { value: 20, message: "Message too small" },
                        })}
                        rows="4"
                        className="w-full k2d-light rounded-md border bg-[#EEEEEE] py-3 px-6 text-base font-medium outline-none shadow-md"
                        placeholder="Enter Your Message"
                      ></textarea>
                      {errors.Message && (
                        <p className="m-2 text-red-600">
                          {errors.Message.message}
                        </p>
                      )}
                    </div>
                    <div className="mt-2">
                      {showAlert && (
                        <div>
                           Thank you for your enquiry. Our executive will reach you!!
                        </div>
                      )}
                    </div>
                    <div>
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="k2d-medium hover:shadow-form w-full rounded-md bg-[#154275] py-3 px-8 text-center text-base font-semibold text-white outline-none"
                      >
                        {isLoading ? "Sending..." : "Send"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  };
  
  export default ContactUs;