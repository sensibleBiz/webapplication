"use client";

import { useState } from "react";
import {
  Box,
  Image,
  VStack,
  HStack,
  Text,
  Badge,
  Button,
  Link,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  FormControl,
  FormLabel,
  Input,
} from "@chakra-ui/react";
import { formatToIndianCurrency } from "../../utils/helperFunctions";
import axios from "axios";
import { API_LINK } from "@/utils/constant";


const PosProductCard = ({
  id,
  name,
  price,
  mrp,
  images = [],
  productInfoUrl = "",
}) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [customerName, setCustomerName] = useState("");
  const [customerMobile, setCustomerMobile] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitOrder = async () => {
    if (!customerName || !customerMobile) {
      alert("Please fill all fields");
      return;
    }

    try {
      setIsSubmitting(true);
      try {
        const formData = {
          name: customerName,
          mobile: "+91" + customerMobile,
          requirement: `${name} with price ${price}`,
          city: "",
          state: "",
          area: "",
          email: "",
          latitude: "",
          longitude: "",
        };
        console.log(formData);
        const response = await axios.post(API_LINK, formData);
        console.log("Response Data:", response?.data);
        if (response.status == 200) {
            alert("Order placed successfully!");
            onClose();
            setCustomerName("");
            setCustomerMobile("");
        }

      } catch (e) {
        alert("Something Went Wrong ..please try again");
        console.error("Error adding document: ", e);
      }

    } catch (error) {
      console.error("Error placing order:", error);
      alert("Failed to place order. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box borderWidth="1px" borderRadius="lg" overflow="hidden">
   
        <Image
          src={images[0]}
          alt={name}
          width="100%"
          height="300px"
          objectFit="contain"
        />

      <VStack p={4} align="start" spacing={2}>
     
          <Text fontWeight="bold" fontSize="lg" noOfLines={1}>
            {name}
          </Text>

        <HStack spacing={1} align="baseline">
          <Text fontWeight="bold" color="blue.600" fontSize="x-large">
            ₹{formatToIndianCurrency(price)}
          </Text>
          <Text fontSize="sm" color="gray.500" textDecoration="line-through">
            ₹{mrp?.toFixed(2)}
          </Text>
          <Badge colorScheme="green" fontSize="xs">
            {Math.round(((mrp - price) / mrp) * 100)}% off
          </Badge>
        </HStack>
        <div className="w-full flex justify-between items-center">
          <Button
            colorScheme="orange"
            width="100%"
            className="w-full flex justify-center mt-5"
            onClick={onOpen}
          >
            Buy Now
          </Button>
        </div>
      </VStack>

      {/* Modal */}
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Enter Customer Details</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <FormControl mb={3}>
              <FormLabel>Customer Name</FormLabel>
              <Input
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter customer name"
              />
            </FormControl>
            <FormControl mb={3}>
              <FormLabel>Mobile Number</FormLabel>
              <Input
                value={customerMobile}
                onChange={(e) => setCustomerMobile(e.target.value)}
                placeholder="Enter mobile number"
              />
            </FormControl>
            <FormControl>
              <FormLabel>Product</FormLabel>
              <Input value={name} isReadOnly />
            </FormControl>
          </ModalBody>
          <ModalFooter>
            <Button
              colorScheme="blue"
              mr={3}
              onClick={handleSubmitOrder}
              isLoading={isSubmitting}
            >
              Submit Order
            </Button>
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default PosProductCard;

// import { formatToIndianCurrency } from '../../utils/helperFunctions'
// import { Box, Image, Text, Button, VStack, HStack, Badge } from '@chakra-ui/react'
// import Link from 'next/link'
// import React from 'react'

// const PosProductCard = ({ id, name, price, mrp, images=[],productInfoUrl="" }) => {
//     return (
//         <Box borderWidth="1px" borderRadius="lg" overflow="hidden">
//           <Link href={`/product/${id}`}>
//             <Image src={images[0]} alt={name} width="100%" height="300px" objectFit="contain" />
//           </Link>
//           <VStack p={4} align="start" spacing={2}>
//             <Link href={`/product/${id}`}>
//               <Text fontWeight="bold" fontSize="lg" noOfLines={1}>
//                 {name}
//               </Text>
//             </Link>
//             <HStack spacing={1} align="baseline">
//               <Text fontWeight="bold" color="blue.600" fontSize="x-large">₹{formatToIndianCurrency(price)}</Text>
//               <Text fontSize="sm" color="gray.500" textDecoration="line-through">₹{mrp?.toFixed(2)}</Text>
//               <Badge colorScheme="green" fontSize="xs">
//                 {Math.round(((mrp - price) / mrp) * 100)}% off
//               </Badge>
//             </HStack>
//             <div className='w-full flex justify-between items-center'>
//             <Link href={`/product/${id}`} width="100%" className='w-full flex justify-center mt-5'>
//             <Button colorScheme="orange" >
//               Buy Now
//             </Button>
//             </Link>
//             </div>

//           </VStack>
//         </Box>
//       )
// }

// export default PosProductCard
