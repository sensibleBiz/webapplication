'use client'

import { formatToIndianCurrency } from '../../utils/helperFunctions'
import { Box, Image, Text, Button, VStack, HStack, Badge } from '@chakra-ui/react'
import Link from 'next/link'
import React from 'react'

export function ProductCard({ id, name, price, mrp, images=[],productInfoUrl="" }) {
    return (
      <Box borderWidth="1px" borderRadius="lg" overflow="hidden">
        <Link href={`/product/${id}`}>
          <Image src={images[0]} alt={name} width="100%" height="300px" objectFit="contain" />
        </Link>
        <VStack p={4} align="start" spacing={2}>
          <Link href={`/product/${id}`}>
            <Text fontWeight="bold" fontSize="lg" noOfLines={1}>
              {name}
            </Text>
          </Link>
          <HStack spacing={1} align="baseline">
            <Text fontWeight="bold" color="blue.600" fontSize="x-large">₹{formatToIndianCurrency(price)}</Text>
            <Text fontSize="sm" color="gray.500" textDecoration="line-through">₹{mrp?.toFixed(2)}</Text>
            <Badge colorScheme="green" fontSize="xs">
              {Math.round(((mrp - price) / mrp) * 100)}% off
            </Badge>
          </HStack>
          <div className='w-full flex justify-between items-center'>
          <Link href={`/product/${id}`} width="100%" className='w-full flex justify-center mt-5'>
          <Button colorScheme="orange" >
            Buy Now
          </Button>
          </Link>

          <Link href={productInfoUrl} width="100%" className='w-full flex justify-center mt-5'>
          <Button colorScheme="blue" >
            View Details
          </Button>
          </Link>
          </div>
          
        </VStack>
        {/* <div class="border border-gray-200 rounded overflow-hidden animate-pulse">
  <div class="w-full h-60 bg-gray-200"></div>
  <div class="p-4 flex flex-col">
    <div class="h-4 bg-gray-200 rounded w-3/4"></div>
    <div class="h-6 flex space-x-2 mt-2">
      <div class="w-1/3 h-full bg-gray-200 rounded"></div>
      <div class="w-1/4 h-full bg-gray-200 rounded"></div>
      <div class="w-1/4 h-full bg-green-200 rounded"></div>
    </div>
    <div class="mt-5 w-full flex justify-center">
      <div class="h-10 w-1/2 bg-blue-200"></div>
    </div>
  </div>
</div> */}
      </Box>
    )
  }

export default ProductCard