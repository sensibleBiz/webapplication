"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Stack,
  Text,
  VStack,
  HStack,
  Switch,
  Icon,
} from "@chakra-ui/react";
import { CheckIcon } from "@chakra-ui/icons";
import firebase_app from "@/firebase/config";
import { collection, getFirestore, onSnapshot } from "firebase/firestore";
import Link from "next/link";
const db = getFirestore(firebase_app);

export default function PricingPlans() {
  const [isYearly, setIsYearly] = useState(false);
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "SUBCRIPTIONS_PLANS"),
      (querySnapshot) => {
        const fetchedData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        const sortByCode = fetchedData.sort((a, b) => a.code - b.code);
        setPlans(sortByCode);
      }
    );

    return () => unsubscribe(); // Clean up the subscription
  }, []);

  return (
    <Box bg={"gray.100"} py={16}>
      <Container maxW="container.xl">
        <VStack spacing={8}>
          <Heading as="h2" size="2xl" textAlign="center">
            Choose Your Plan
          </Heading>
          <HStack>
            <Text>6 Monthly</Text>
            <Switch
              size="lg"
              isChecked={isYearly}
              onChange={() => setIsYearly(!isYearly)}
            />
            <Text>Yearly</Text>
            {/* <Text color="green.500" fontWeight="medium">
              (Save 20%)
            </Text> */}
          </HStack>
          <Stack
            direction={{ base: "column", md: "row" }}
            spacing={8}
            align="stretch"
          >
            {plans.map((plan) => (
              <Box
                key={plan.name}
                bg={"white"}
                border="1px"
                borderColor={"gray.200"}
                borderRadius="lg"
                p={6}
                shadow="md"
                width={{ base: "full", md: "33.333%" }}
              >
                <VStack align="stretch" spacing={4}>
                  <Heading as="h3" size="lg">
                    {plan.name}
                  </Heading>
                  <Text>{plan.description}</Text>
                  <Heading as="h4" size="2xl">
                    ₹{isYearly ? plan.yearlyPrice : plan.halfMonthlyPrice}
                    <Text as="span" fontSize="md" fontWeight="normal">
                      /{isYearly ? "year" : "6 months"}
                    </Text>
                  </Heading>
                  <VStack align="stretch" spacing={2}>
                    {plan.features.map((feature, index) => (
                      <HStack key={index}>
                        <Icon as={CheckIcon} color="green.500" />
                        <Text>{feature}</Text>
                      </HStack>
                    ))}
                  </VStack>
                  <Link href={'/home#enquiry'} >
                  <Button colorScheme="blue" size="lg" mt={4}>
                    Book Demo
                  </Button>
                  </Link>
                  
                </VStack>
              </Box>
            ))}
          </Stack>
        </VStack>
      </Container>
    </Box>
  );
}
