'use client'

import { Box, Heading, SimpleGrid, Container, Flex, useBreakpointValue } from '@chakra-ui/react'

import { collection, getFirestore, onSnapshot } from "firebase/firestore";
import { useEffect,useState  } from 'react'
import firebase_app from '@/firebase/config'
import PosProductCard from './PosProductCard';
const db = getFirestore(firebase_app);

const PosShop = () => {
   const [filteredProducts, setFilteredProducts] = useState()
   const [loading, setLoading] = useState(false)
   const isMobile = useBreakpointValue({ base: true, md: false })
 
     useEffect(() => {
       const unsubscribe = onSnapshot(collection(db, "PRODUCTS"), (querySnapshot) => {
         const fetchedData = querySnapshot.docs.map((doc) => ({
           id: doc.id,
           ...doc.data(),
         })).filter((product) => product.isPosShop === true); 
         setFilteredProducts(fetchedData)
         setLoading(false);
       });
     
       return () => unsubscribe(); // Clean up the subscription
     }, []);
     

 

 

 
 
     return (
       <Container maxW="container.xl" py={8}>
       <Heading as="h1" mb={6}>Our Products</Heading>
       <Flex direction={{ base: 'column', md: 'row' }} gap={6}>
         <SimpleGrid columns={{ base: 1, sm: 2, md: 2, lg: 3 }} spacing={6} flex={1}>
           {filteredProducts?.map((product) => (
             <PosProductCard key={product.id} {...product} />
           ))}
         </SimpleGrid>
       </Flex>
     </Container>
     )
}

export default PosShop