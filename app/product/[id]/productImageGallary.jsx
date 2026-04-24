'use client'

import { useEffect, useState } from 'react'
import { Box, Image, Flex, AspectRatio } from '@chakra-ui/react'

export function ProductImageGallery({ images=[] }) {
  const [selectedImage, setSelectedImage] = useState()
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 })

//   const handleMouseMove = (e) => {
//     const { left, top, width, height } = e.currentTarget.getBoundingClientRect()
//     const x = (e.clientX - left) / width
//     const y = (e.clientY - top) / height
//     setZoomPosition({ x, y })
//   }

useEffect(() => {
    if (images.length > 0) {
        setSelectedImage(images[0]) // Set the first image as the selected image
      }
},[images])

  return (
    <Box>
      <AspectRatio ratio={1} mb={4}>
        <Box
          position="relative"
          overflow="hidden"
          borderRadius="md"
        >
          <Image
            src={selectedImage}
            alt="Product image"
            objectFit="contain"
            width="100%"
            height="100%"
          />
        </Box>
      </AspectRatio>
      <Flex gap={2} overflowX="auto" pb={2}>
        {images.map((image, index) => (
          <Box
            key={index}
            cursor="pointer"
            borderWidth={2}
            borderColor={image === selectedImage ? 'blue.500' : 'transparent'}
            borderRadius="md"
            overflow="hidden"
            flexShrink={0}
          >
            <Image
              src={image}
              alt={`Product thumbnail ${index + 1}`}
              objectFit="cover"
              width="60px"
              height="60px"
              onClick={() => setSelectedImage(image)}
            />
          </Box>
        ))}
      </Flex>
    </Box>
  )
}

