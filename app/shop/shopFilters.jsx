'use client'

import { VStack, Heading, Checkbox, RangeSlider, RangeSliderTrack, RangeSliderFilledTrack, RangeSliderThumb, Text, Box } from '@chakra-ui/react'
import { useState } from 'react'

const ShopFilters = ({ categories, onCategoryChange, onPriceChange }) => {
    const [selectedCategories, setSelectedCategories] = useState([])
    const [priceRange, setPriceRange] = useState([0, 200])
  
    const handleCategoryChange = (category) => {
      const updatedCategories = selectedCategories.includes(category)
        ? selectedCategories.filter(c => c !== category)
        : [...selectedCategories, category]
      setSelectedCategories(updatedCategories)
      onCategoryChange(updatedCategories)
    }
  
    const handlePriceChange = (values) => {
      setPriceRange(values)
      onPriceChange(values[0], values[1])
    }
  
    return (
      <VStack align="stretch" spacing={6} width="100%">
        <Box className='flex flex-col gap-4'>
          <Heading size="md" mb={3}>Categories</Heading>
          {categories?.map(category => (
            <Checkbox 
              key={category} 
              isChecked={selectedCategories.includes(category)}
              onChange={() => handleCategoryChange(category)}
            >
              {category}
            </Checkbox>
          ))}
        </Box>
        <Box>
          <Heading size="md" mb={3}>Price Range</Heading>
          <RangeSlider
            aria-label={['min', 'max']}
            defaultValue={[0, 200]}
            min={0}
            max={200}
            step={10}
            onChange={handlePriceChange}
          >
            <RangeSliderTrack>
              <RangeSliderFilledTrack />
            </RangeSliderTrack>
            <RangeSliderThumb index={0} />
            <RangeSliderThumb index={1} />
          </RangeSlider>
          <Text mt={2}>
          ₹{priceRange[0]} - ₹{priceRange[1]}
          </Text>
        </Box>
      </VStack>
    )
  }

export default ShopFilters