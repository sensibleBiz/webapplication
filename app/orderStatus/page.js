"use client";

import { useEffect, useState } from "react";
import { Box, Text, VStack, Button, Icon } from "@chakra-ui/react";
import { CheckCircleIcon, WarningIcon } from "@chakra-ui/icons";
import axios from "axios";
import { useDispatch } from "react-redux";
import PaymentVerificationLoader from "./PaymentVerificationLoader";
import { clearCart } from "../../store/cartSlice";
import Link from "next/link";

export default function OrderStatus() {
  const [status, setStatus] = useState(false);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const transactionId = localStorage.getItem("transactionId");

  useEffect(() => {
    if (transactionId) {
      handlePayment();
    }
  }, [transactionId]);

  const handlePayment = async () => {
    const data = {
      merchantId: "M18CLSPZK1MZ",
      // merchantId: "PGTESTPAYUAT131",
      merchantTransactionId: transactionId
    };
    console.log(data)
    try {
      const response = await axios.post("https://asia-south1-uvpixcel.cloudfunctions.net/Phonepe-PayAPI/payAPI/status",data);
      // const response = await axios.post("https://asia-south1-sensiblebizpro.cloudfunctions.net/PhonePeAPI/payAPI/status",data);
      console.log(response)

      if (response.data.success && response.data.data?.state === "COMPLETED") {
        setStatus(true);
        dispatch(clearCart());
        localStorage.removeItem("transactionId");
      }
      setLoading(false);
    } catch (err) {
      setLoading(false);
      console.log(err);
    }
  };
  return loading ? (
    <PaymentVerificationLoader text="Processing your payment..." />
  ) : (
    <Box
      className="flex items-center justify-center h-screen"
      bg={status ? "green.50" : "red.50"}
    >
      <VStack
        spacing={6}
        className="p-8 rounded-lg shadow-lg text-center"
        bg="white"
        maxW="lg"
        w="full"
      >
        <Icon
          as={status ? CheckCircleIcon : WarningIcon}
          boxSize={12}
          color={status ? "green.400" : "red.400"}
        />
        <Text
          fontSize="2xl"
          className={status ? "text-green-600" : "text-red-600"}
        >
          {status ? "Order Successful!" : "Order Failed!"}
        </Text>
        <Text fontSize="md" color="gray.600">
          {status
            ? "Thank you for your purchase. Add more item to the cart..."
            : "Something went wrong. Try again later..."}
        </Text>
        <Link href={'/shop'}>
        <Button
          colorScheme={status ? "green" : "red"}
        >
          Go to Cart
        </Button>
        </Link>
      </VStack>
    </Box>
  );
}
