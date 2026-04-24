"use client";

import { useState, useEffect } from "react";
import {
  Box,
  VStack,
  HStack,
  Text,
  Image,
  Button,
  Divider,
  Heading,
} from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, removeFromCart } from "../../../store/cartSlice";
import { formatToIndianCurrency } from "../../../utils/helperFunctions";
import Link from "next/link";

export default function Cart() {
  // const [cartItems, setCartItems] = useState([])
  const [total, setTotal] = useState(0);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  useEffect(() => {
    setTotal(
      cartItems?.reduce((sum, item) => sum + item.price * item.quantity, 0)
    );
  }, []);

  return (
    <div className="min-h-[824px]">
        <Box maxW="container.xl" mx="auto" py={8} px={4}>
      <Heading as="h2" size="xl" mb={8}>
        Your Cart
      </Heading>
      <VStack spacing={4} align="stretch">
        {cartItems.length === 0 ? (
          <p>Your cart is empty. <Link
          href="/shop"
          className="font-medium tracking-wide transition-colors duration-200 hover:text-blue-900 underline"
        >
         Shop a product
        </Link></p>
        ) : (
          <>
            {cartItems.map((item) => (
              <HStack key={item.id} justify="space-between">
                <Image
                  src={item.images[0]}
                  alt={item.name}
                  boxSize="100px"
                  objectFit="contain"
                />
                <VStack align="start" flex={1}>
                  <Text fontWeight="bold" fontSize="lg">
                    {item.name}
                  </Text>
                  <Text fontSize="md" color="gray.600">
                    Quantity: {item.quantity}
                  </Text>
                  <Text fontSize="md" color="gray.600">
                    Price: {formatToIndianCurrency(item?.price)}
                  </Text>
                </VStack>
                <Text fontWeight="bold" fontSize="lg">
                  Rs. {formatToIndianCurrency((item.price * item.quantity))}
                </Text>
                <Button
                  colorScheme="red"
                  size="sm"
                  onClick={() => handleRemove(item.id)}
                >
                  Remove
                </Button>
              </HStack>
            ))}
            <Divider />
            <HStack justify="space-between">
              <Text fontSize="xl" fontWeight="bold">
                Total
              </Text>
              <Text fontSize="xl" fontWeight="bold">
                Rs. {formatToIndianCurrency(total)}
              </Text>
            </HStack>
            <Link href={'/checkout'} className="w-[15%]">
            <Button colorScheme="blue" size="lg" >
              Proceed to Checkout
            </Button>
            </Link>
            
          </>
        )}
      </VStack>
    </Box>
    </div>
    
  );
}
