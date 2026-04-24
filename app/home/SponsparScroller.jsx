'use client'

import { Box, Flex, Button, Image } from '@chakra-ui/react'
import { ChevronLeftIcon, ChevronRightIcon } from '@chakra-ui/icons'
import { useState, useRef } from 'react'

export default function SponsparScroller() {
  const scrollContainerRef = useRef(null)
  const [scrollPosition, setScrollPosition] = useState(0)

  const productWidth = 150
  const gap = 16
  const totalProductWidth = productWidth + gap;

  const sponsors = [
    { id: 1, img: "/image/sponsors/client_1.jpg" },
    { id: 2, img: "/image/sponsors/client_2.png" },
    { id: 3, img: "/image/sponsors/client_3.png" },
    { id: 4, img: "/image/sponsors/client_4.png" },
    { id: 5, img: "/image/sponsors/client_5.jpg" },
    { id: 6, img: "/image/sponsors/client_6.jpg" },
    { id: 7, img: "/image/sponsors/client_7.png" },
    { id: 8, img: "/image/sponsors/client_8.png" },
  ];

  // duplicate for infinite loop
  const loopData = [...sponsors, ...sponsors];

  return (
    <Box position="relative" w="full" maxW="screen-xl" mx="auto" px={4} overflow="hidden">

      {/* 🔥 TOP ROW (LEFT → RIGHT) */}
      <Flex
        gap={4}
        py={2}
        sx={{
          width: "max-content",
          animation: "scrollLeft 25s linear infinite",
        }}
      >
        {loopData.map((product, index) => (
          <Box key={`top-${product.id}-${index}`} flexShrink={0} w={`${productWidth}px`} borderWidth={1} borderRadius="lg" overflow="hidden">
            <Image src={product.img} width="100%" height="150px" objectFit="contain"/>
          </Box>
        ))}
      </Flex>

      {/* 🔥 BOTTOM ROW (RIGHT → LEFT) */}
      <Flex
        gap={4}
        py={2}
        sx={{
          width: "max-content",
          animation: "scrollRight 25s linear infinite",
        }}
      >
        {loopData.map((product, index) => (
          <Box key={`bottom-${product.id}-${index}`} flexShrink={0} w={`${productWidth}px`} borderWidth={1} borderRadius="lg" overflow="hidden">
            <Image src={product.img} width="100%" height="150px" objectFit="contain"/>
          </Box>
        ))}
      </Flex>

      {/* BUTTONS (UNCHANGED) */}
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
        onClick={() =>
          setScrollPosition((prev) => {
            const maxScroll = sponsors.length * totalProductWidth - (scrollContainerRef.current?.offsetWidth || 0);
            return prev + 100 > maxScroll ? maxScroll : prev + 100;
          })
        }
        zIndex={2}
      >
        <ChevronRightIcon />
      </Button>

      {/* 🔥 GLOBAL KEYFRAMES (THIS FIXES IT) */}
      <style>
        {`
          @keyframes scrollLeft {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }

          @keyframes scrollRight {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }
        `}
      </style>

    </Box>
  )
}