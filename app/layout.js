'use client'
import { Inter } from "next/font/google";
import dynamic from "next/dynamic";
import "./globals.css";
import { Box, Button } from "@chakra-ui/react";
import { BsChatLeftTextFill } from "react-icons/bs";
import { IoLogoWhatsapp } from "react-icons/io";
import { Providers } from "./providers";
import Link from "next/link";
import ClarityInit from "../components/clarity-init";
import { Provider } from "react-redux";
import store,{persistor} from "../store";
import { PersistGate } from 'redux-persist/integration/react';
import { SENSIBLE_MOBILE_NO } from "@/utils/constant";
import { GoogleTagManager } from '@next/third-parties/google'
import { usePathname } from "next/navigation";
import Script from "next/script";
const Header = dynamic(() => import("../components/Header/Header"), {
  ssr: false,
});
const Footer = dynamic(() => import("../components/Footer/Footer"), {
  ssr: false,
});
const inter = Inter({ subsets: ["latin"] });

 const metadata = {
  title: "Sensible Connect Solution Pvt Ltd.",
  description: "KISOK | POS | THERMAL PRINTER",
};

export default function RootLayout({ children }) {
  const pathname = usePathname(); 


    // Define pages WITHOUT layout
    const noLayoutPages = ['/posShop'];

    // If current page is in noLayoutPages, skip Header/Footer
    const showLayout = !noLayoutPages.includes(pathname);




  return (
    <html lang="en">
      <body className={inter.className}>
        <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
        <Providers>
          <ClarityInit />
          {showLayout && <Header />} {/* ✅ render conditionally */}
          {showLayout && (
                <>
                  {/* <Box className="lg:hidden ... drop-shadow-[5px_8px_8px_#000000]" position="fixed" bottom="20px" right={["16px", "84px"]} zIndex={3}>
                    <Link href="#enquiry">
                      <span className="...">Enquiry <BsChatLeftTextFill /></span>
                    </Link>
                  </Box>
                  <Box className="lg:hidden ..." position="fixed" bottom="100px" right={["16px", "84px"]} zIndex={3}>
                    <Link href={`https://wa.me/${SENSIBLE_MOBILE_NO}`}>
                      <span className="..."><IoLogoWhatsapp className="w-5 h-5"/></span>
                    </Link>
                  </Box> */}
                  <Box
                    className="lg:hidden drop-shadow-[5px_8px_8px_#000000]"
                    // onClick={scrollToTop}
                    position="fixed"
                    bottom="20px"
                    right={["16px", "84px"]}
                    zIndex={3}
                  >
                    <Link href="#enquiry">
                      <span className="k2d-light flex items-center justify-center gap-2 p-4 font-medium text-[14px] tracking-wide text-white rounded shadow-md bg-[#E31E24] focus:shadow-outline focus:outline-none">
                        Enquiry
                        <BsChatLeftTextFill />
                      </span>
                    </Link>
                  </Box>
                  <Box
                    className="lg:hidden drop-shadow-[5px_8px_8px_#000000]"
                    // onClick={scrollToTop}
                    position="fixed"
                    bottom="100px"
                    right={["16px", "84px"]}
                    zIndex={3}
                  >
                    <Link href={`https://wa.me/${SENSIBLE_MOBILE_NO}`}>
                      <span className="k2d-light flex items-center justify-center gap-2 p-4 font-medium text-[14px] tracking-wide text-white rounded shadow-md bg-[#25d366] focus:shadow-outline focus:outline-none">
                        {/* <FaSquarePhone className="w-5 h-5"/> */}
                        <IoLogoWhatsapp className="w-5 h-5"/>
                      </span>
                    </Link>
                  </Box>
                </>
              )}
          {children}
          {showLayout && <Footer />}
        </Providers>
        </PersistGate>
        </Provider>
           {/* ✅ Add Tawk.to script here */}
        {/* <Script id="tawk-to" strategy="afterInteractive">
          {`
            var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
            (function(){
              var s1 = document.createElement("script"),
                  s0 = document.getElementsByTagName("script")[0];
              s1.async = true;
              s1.src = 'https://embed.tawk.to/68a6ae06e1794d192c470b19/1j35hfj4l';
              s1.charset = 'UTF-8';
              s1.setAttribute('crossorigin','*');
              s0.parentNode.insertBefore(s1, s0);
            })();
          `}
        </Script> */}
      </body>
      <GoogleTagManager gtmId="GTM-W5L59HDF" />
    </html>
  );
}




