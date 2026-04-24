"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  Box,
  Container,
  Flex,
  Image,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Badge,
  Divider,
  List,
  ListItem,
  ListIcon,
  useToast,
  TableContainer,
  Tbody,
  Tr,
  Td,
} from "@chakra-ui/react";
import { StarIcon, CheckCircleIcon } from "@chakra-ui/icons";
import { ProductImageGallery } from "./productImageGallary";
import { collection, getFirestore, onSnapshot } from "firebase/firestore";
import { doc, getDoc } from "firebase/firestore";
import firebase_app from "@/firebase/config";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../store/cartSlice";
import { Table } from "antd";

const db = getFirestore(firebase_app);
// This would typically come from an API or database

export default function ProductPage() {
  const params = useParams();
  const toast = useToast();
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  // Find the product based on the id from the URL
  //   const product = products.find(p => p.id === params.id)

  useEffect(() => {
    const fetchProductById = async () => {
      setLoading(true); // Optional: Set loading state
      try {
        const productId = params.id; // Replace with the actual product ID
        const productDocRef = doc(db, "PRODUCTS", productId);
        const productDoc = await getDoc(productDocRef);

        if (productDoc.exists()) {
          setProduct({ id: productDoc.id, ...productDoc.data() });
          console.log({ id: productDoc.id, ...productDoc.data() });
        } else {
          console.error("No such product found!");
          setProduct(null); // Handle no product found case
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false); // Set loading to false
      }
    };

    fetchProductById();
  }, []);

  if (!product) {
    return <Box>Product not found</Box>;
  }

  const handleAddToCart = () => {
    toast({
      title: "Added to cart",
      description: `${quantity} ${quantity > 1 ? "items" : "item"} added`,
      status: "success",
      duration: 1000,
      isClosable: true,
      position: "top-right",
    });

    dispatch(addToCart({ ...product, quantity }));
  };

  return (
    <Container maxW="container.xl" py={8}>
      <Flex direction={{ base: "column", md: "row" }} gap={8}>
        <Box flex={1}>
          <ProductImageGallery images={product.images} />
        </Box>
        <VStack align="stretch" flex={1} spacing={4}>
          <Heading as="h1" size="xl">
            {product.name}
          </Heading>
          {/* <HStack>
          {product.inStock && (
            <Badge colorScheme="green" fontSize="md" alignSelf="start">
              In Stock
            </Badge>
          )}
            <Badge colorScheme="green" fontSize="md" px={2} py={1}>
              {product.rating} <StarIcon color="yellow.400" />
            </Badge>
            <Text color="gray.500">({product.reviews} reviews)</Text>
          </HStack> */}
          <HStack spacing={2} align="baseline">
            <Text fontSize="2xl" fontWeight="bold" color="blue.600">
              ₹{product?.price?.toFixed(2)}
            </Text>
            <Text fontSize="lg" color="gray.500" textDecoration="line-through">
              ₹{product?.mrp?.toFixed(2)}
            </Text>
            <Badge colorScheme="green">
              {Math.round(
                ((product?.mrp - product?.price) / product?.mrp) * 100
              )}
              % off
            </Badge>
          </HStack>
          <Text textAlign="justify">{product.description}</Text>
          <Divider />
          <Heading as="h3" size="md">
            Key Features
          </Heading>
          <List spacing={2}>
            {product?.features?.map((feature, index) => (
              <ListItem key={index}>
                <ListIcon
                  as={CheckCircleIcon}
                  color="green.500"
                  textAlign="justify"
                />
                {feature}
              </ListItem>
            ))}
          </List>
          <Divider />
          <HStack>
            <Button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              -
            </Button>
            <Text>{quantity}</Text>
            <Button onClick={() => setQuantity(quantity + 1)}>+</Button>
          </HStack>
          <div className="flex justify-between">
          <Button
            colorScheme="orange"
            size="lg"
            onClick={handleAddToCart}
            isDisabled={!product.inStock}
          >
            {product.inStock ? "Add to Cart" : "Out of Stock"}
          </Button>
          {/* <Button
            colorScheme="blue"
            size="lg"
            // onClick={handleAddToCart}
            // isDisabled={!product.inStock}
          >
            Get A Free Demo
          </Button> */}
          </div>
        </VStack>
      </Flex>
      <div className="max-w-[1024px] m-auto px-4">
        <div className="mb-10 mt-10 flex flex-wrap gap-10 justify-center">
          {product?.specs?.map((spec, index) => {
            return (
              <div
                key={index}
                className="w-[40%] sm:w-52 sm:h-60 rounded-xl overflow-hidden shadow-[rgba(50,50,93,0.25)_0px_6px_12px_-2px,_rgba(0,0,0,0.3)_0px_3px_7px_-3px] hover:shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)] transform-all duration-300"
              >
                <div className="bg-[#eeeaea] flex flex-col justify-center h-24 sm:h-28 items-center">
                  <img className="h-12" src={`${spec.image}`} alt="spec_01" />
                  {/* <IoMdTabletLandscape/> #F3F3F3*/}
                  {/* <BsFillUsbFill /> */}
                  {/* <span>{spec.item}</span> */}
                </div>
                <div className="bg-white p-5 flex items-center justify-center text-center font-bold h-28">
                  {spec.name}
                </div>
              </div>
            );
          })}
        </div>

        <div>
          {
            product?.hardwareSpecification &&  <div className="max-w-2xl mx-auto p-4 bg-white shadow-lg rounded-lg">
            <h2 className="text-2xl font-bold mb-4 text-[#154275]">
              Hardware Specifications
            </h2>
            <ul className="space-y-4">
              {product?.hardwareSpecification?.map((spec, index) => (
                <li
                  key={index}
                  className="border-b border-gray-200 pb-2 last:border-b-0"
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between">
                    <span className="font-semibold text-gray-700">
                      {spec.title}
                    </span>
                    <span className="text-gray-600 mt-1 sm:mt-0">
                      {spec.value}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          }
         
        </div>
        <div className="mt-8">
        {
            product?.softwareSpecification &&  <div className="max-w-2xl mx-auto p-4 bg-white shadow-lg rounded-lg">
            <h2 className="text-2xl font-bold mb-4 text-[#154275]">
              Software Specifications
            </h2>
            <ul className="space-y-4">
              {product?.softwareSpecification?.map((spec, index) => (
                <li
                  key={index}
                  className="border-b border-gray-200 pb-2 last:border-b-0"
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between">
                    <span className="font-semibold text-gray-700">
                      {spec.title}
                    </span>
                    <span className="text-gray-600 mt-1 sm:mt-0">
                      {spec.value}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          }


        </div>
      </div>
    </Container>
  );
}
