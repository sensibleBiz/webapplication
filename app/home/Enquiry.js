"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { API_LINK } from "../../utils/constant";
import { Alert } from "antd";
const Enquiry = ({isShowEnquiry=true,showTextOnly=false,handleCancel=()=>{}}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [isChecked, setIsChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [coordinates, setCoordinates] = useState({ latitude: 0, longitude: 0 });
  useEffect(() => {
    setShowAlert(false)
    navigator.geolocation.getCurrentPosition((position) => {
      const { latitude, longitude } = position.coords;
      //  console.log(position.coords.longitude,position.coords.latitude)
      setCoordinates({ latitude, longitude });
    });
  }, []);

  const onSubmit = async (data) => {
    setIsLoading(true);
    // console.log(data);

    try {
      const formData = {
        name: data?.firstName,
        mobile: "+91" + data?.phoneNumber,
        requirement: data?.Message,
        city: "",
        state: "",
        area: "",
        email: "default@gmail.com",
        latitude: coordinates?.latitude,
        longitude: coordinates?.longitude,
      };
      // console.log(formData)
      const response = await axios.post(API_LINK, formData);
      // console.log('Response Data:', response);
      if (response.status == 200) {
        setShowAlert(true);
        reset();
        handleCancel()
        setIsLoading(false);
        
      }
      setIsLoading(false);
    } catch (e) {
      setIsLoading(false);
      // alert("Something Went Wrong ..please try again");
      // console.error("Error adding document: ", e.message);
    }
  };
  return (
    <section id="enquiry">
      {showAlert && (
        <Alert
          message="Success"
          description="Our representive will call you shortly,meanwhile you can explore our prodcuts on website."
          type="success"
          showIcon
        />
      )}

      {
        isShowEnquiry && <div className="bg-[#F3F3F3] text-center py-16">
        <h2 className="k2d-light text-center text-2xl lg:text-3xl font-semibold">
          Get Demo Today
        </h2>
      </div>
      }
      
      {
        showTextOnly &&  <div className="text-center">
        <h2 className="k2d-light text-center text-2xl lg:text-3xl font-semibold">
          Get Demo Today
        </h2>
      </div>
      }
     
      <div className="flex items-center justify-center p-4">
        <div className="mx-auto w-full max-w-[550px] bg-white">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="k2d-medium">
              <div className="mb-5 w-full">
                <label className="mb-3 block text-base font-medium">Name</label>
                <input
                  {...register("firstName", { required: true })}
                  type="text"
                  placeholder="Name"
                  className="w-full k2d-light rounded-md border bg-[#fdfbfb] py-3 px-6 text-base font-medium outline-none shadow-md"
                />
                {errors.firstName?.type === "required" && (
                  <p className="m-2 text-red-600" role="alert">
                    name is required
                  </p>
                )}
              </div>
              {/* <div className="mb-5 w-full sm:w-1/2">
                <label className="mb-3 block text-base font-medium">
                  Last Name
                </label>
                <input
                  type="text"
                  {...register("lastName", { required: true })}
                  placeholder="Last Name"
                  className="w-full k2d-light rounded-md border bg-[#EEEEEE] py-3 px-6 text-base font-medium outline-none shadow-md"
                />
                {errors.lastName?.type === "required" && (
                  <p className="m-2 text-red-600" role="alert">
                    Last name is required
                  </p>
                )}
              </div> */}
            </div>
            {/* <div className="k2d-medium mb-5">
              <label className="mb-3 block text-base font-medium">
                Company Name
              </label>
              <input
                {...register("companyName", { required: true })}
                type="text"
                placeholder="Company Name"
                className="w-full k2d-light rounded-md border bg-[#EEEEEE] py-3 px-6 text-base font-medium outline-none shadow-md"
              />
              {errors.companyName?.type === "required" && (
                <p className="m-2 text-red-600" role="alert">
                  Company name is required
                </p>
              )}
            </div> */}
            <div className="k2d-medium">
              {/* <div className="mb-5 w-full sm:w-1/2">
                <label className="mb-3 block text-base font-medium">
                  Email
                </label>
                <input
                  {...register("email", { required: true })}
                  type="email"
                  placeholder="Email Address"
                  className="w-full k2d-light rounded-md border bg-[#EEEEEE] py-3 px-6 text-base font-medium outline-none shadow-md"
                />
                {errors.email?.type === "required" && (
                  <p className="m-2 text-red-600" role="alert">
                    Enter valid email
                  </p>
                )}
              </div> */}
              <div className="mb-5 w-full">
                <label className="mb-3 block text-base font-medium">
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
                  className="w-full k2d-light rounded-md border bg-[#fdfbfb] py-3 px-6 text-base font-medium outline-none shadow-md"
                />
                {errors.phoneNumber && (
                  <p className="m-2 text-red-600">
                    {errors.phoneNumber.message}
                  </p>
                )}
              </div>
            </div>
            {/* <div className="k2d-medium mb-5">
              <label className="mb-3 block text-base font-medium">
                Product Name
              </label>
              <select
                {...register("productName", {
                  required: true,
                  validate: (value) => value !== "0",
                })}
                defaultValue="0"
                className="w-full k2d-light rounded-md border bg-[#EEEEEE] py-3 px-6 text-base font-medium outline-none shadow-md text-[#AEAEAE] focus:text-black"
              >
                <option value="0" disabled>
                  Select Product
                </option>
                {Products.products.map((product) => {
                  return (
                    <option key={product.id} value={product.title}>
                      {product.title}
                    </option>
                  );
                })}
                <option value="other">Others</option>
              </select>
              {errors.productName && (
                <p className="m-2 text-red-600" role="alert">
                  Please select a product
                </p>
              )}
            </div> */}

            <div className="k2d-medium mb-5 pt-3">
              <label className="mb-3 block text-base font-medium">
                Enter Your Message
              </label>
              <textarea
                {...register("Message", {
                  required: "Enter your enquiry",
                  // minLength: { value: 20, message: "Message too small" },
                })}
                rows="6"
                className="w-full k2d-light rounded-md border bg-[#fdfbfb] py-3 px-6 text-base font-medium outline-none shadow-md"
                placeholder="To Get Best QUOTES Describe Your Requirements in Detail Like:
                - What Are You Looking For
                - Features / Specifications
                - Application / Usage
                - Minimum Order Quantity, etc"
              ></textarea>
              {errors.Message && (
                <p className="m-2 text-red-600">{errors.Message.message}</p>
              )}
            </div>
            {/* <div className="k2d-regular flex gap-2 mb-5 items-start">
              <input
                onClick={() => setIsChecked(!isChecked)}
                className="mt-[5px]"
                type="checkbox"
              />
              <span>
                By Selecting This you Agree our{" "}
                <Link className="underline text-blue-600" href="/home">
                  Terms & Conditions
                </Link>
              </span>
            </div> */}
            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="k2d-medium hover:shadow-form w-full rounded-md bg-[#154275] py-3 px-8 text-center text-base font-semibold text-white outline-none"
              >
                {isLoading ? "Submitting..." : "Submit"}
              </button>
            </div>
            {/* <div className="mt-2">
              {showAlert && (
                  alert("Thanks for submitting this form!")
              )}
            </div> */}
          </form>
        </div>
      </div>
    </section>
  );
};
export default Enquiry;
