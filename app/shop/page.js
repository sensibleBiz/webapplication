'use client'

import { Box, Heading, SimpleGrid, Container, Flex, useBreakpointValue } from '@chakra-ui/react'
import  ProductCard  from "./productCard"
import { collection, getFirestore, onSnapshot } from "firebase/firestore";
import { useEffect,useState  } from 'react'
import firebase_app from '@/firebase/config'
const db = getFirestore(firebase_app);
const Shop = () => {
  const [filteredProducts, setFilteredProducts] = useState()
  const [loading, setLoading] = useState(false)
  const isMobile = useBreakpointValue({ base: true, md: false })

    useEffect(() => {
      const unsubscribe = onSnapshot(collection(db, "PRODUCTS"), (querySnapshot) => {
        const fetchedData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })).filter((item) => item?.isPosShop === false);
        setFilteredProducts(fetchedData)
        setLoading(false);
      });
    
      return () => unsubscribe(); // Clean up the subscription
    }, []);
    
    
    return (
      <Container maxW="container.xl" py={8}>
      <Heading as="h1" mb={6}>Our Products</Heading>
      <Flex direction={{ base: 'column', md: 'row' }} gap={6}>
        {/* {isMobile && (
          <Box mb={4}>
            <ShopFilters 
              categories={categories}
              onCategoryChange={handleCategoryChange}
              onPriceChange={handlePriceChange}
            />
          </Box>
        )} */}
        {/* {!isMobile && (
          <Box width="250px" flexShrink={0}>
            <ShopFilters 
              categories={categories}
              onCategoryChange={handleCategoryChange}
              onPriceChange={handlePriceChange}
            />
          </Box>
        )} */}
        <SimpleGrid columns={{ base: 1, sm: 2, md: 2, lg: 3 }} spacing={6} flex={1}>
          {filteredProducts?.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </SimpleGrid>
      </Flex>
    </Container>
    //   <Container maxW="container.xl" py={8}>
    //   <Heading as="h1" mb={6}>Our Products</Heading>
    //   <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={6}>
    //     {products.map((product) => (
    //       <ProductCard key={product.id} {...product} />
    //     ))}
    //   </SimpleGrid>
    // </Container>
    )
  }

export default Shop
