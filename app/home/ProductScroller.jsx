'use client'

import { useRef, useEffect, useState } from 'react'
import { Box, Flex, Text, Button, Image, VStack } from '@chakra-ui/react'
import { ChevronLeftIcon, ChevronRightIcon } from '@chakra-ui/icons'
import firebase_app from '@/firebase/config'
import { collection, getFirestore, onSnapshot } from "firebase/firestore";
import Link from 'next/link'
const db = getFirestore(firebase_app);

export default function ProductScroller() {
  const scrollContainerRef = useRef(null)
  const [scrollPosition, setScrollPosition] = useState(0)
  const [filteredProducts, setFilteredProducts] = useState()
  const [isPaused, setIsPaused] = useState(false);  

  const productWidth = 250 // Width of each product card
  const gap = 16 // Gap between products
  const totalProductWidth = productWidth + gap;
   useEffect(() => {
      const unsubscribe = onSnapshot(collection(db, "PRODUCTS"), (querySnapshot) => {
        const fetchedData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setFilteredProducts(fetchedData)
      });
    
      return () => unsubscribe(); // Clean up the subscription
    }, []);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current
    if (!scrollContainer) return

    let animationFrameId;

    const autoScroll = () => {
        if (!isPaused) {
          setScrollPosition((prevPosition) => {
            const maxScroll = filteredProducts?.length * totalProductWidth;
            const newPosition = prevPosition + 0.5; // Adjust this value to control scroll speed
            return newPosition >= maxScroll ? 0 : newPosition; 
          });
        }
        animationFrameId = requestAnimationFrame(autoScroll);
      };

    animationFrameId = requestAnimationFrame(autoScroll)

    return () => {
      cancelAnimationFrame(animationFrameId)
    }
  }, [isPaused, filteredProducts])

//   const displayProducts = [...filteredProducts, ...filteredProducts] // Duplicate products for seamless looping

  return (
    <Box position="relative" w="full" maxW="screen-xl" mx="auto" px={4} overflow="hidden">
      <Flex
        ref={scrollContainerRef}
        gap={4}
        py={4}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        style={{
          transform: `translateX(-${scrollPosition}px)`,
          transition: 'transform 0.1s linear',
        }}
      >
        {filteredProducts?.map((product, index) => (
          <Box key={`${product.id}-${index}`} flexShrink={0} w={`${productWidth}px`} borderWidth={1} borderRadius="lg" overflow="hidden">
            <Image src={product.images[0]} alt={product.name} width="100%" height="300px" objectFit="contain"/>
            <VStack p={4} align="start">
              <Text fontWeight="semibold" fontSize="lg">{product.name}</Text>
              <Text color="gray.600">Rs.{product.price.toFixed(2)}</Text>
              <Link href={`/product/${product.id}`} width="100%" className='w-full flex justify-center mt-5'>
          <Button colorScheme="blue" >
            View Details
          </Button>
          </Link>
            </VStack>
          </Box>
        ))}
      </Flex>
      <Button
        position="absolute"
        left={0}
        top="50%"
        transform="translateY(-50%)"
        onClick={() => setScrollPosition((prev) => (prev - 100 < 0 ? 0 : prev - 100))}
        zIndex={2}
      >
        <ChevronLeftIcon />
      </Button>
      <Button
        position="absolute"
        right={0}
        top="50%"
        transform="translateY(-50%)"
        onClick={() => setScrollPosition((prev) => prev + 100)}
        zIndex={2}
      >
        <ChevronRightIcon />
      </Button>
    </Box>
  )
}
