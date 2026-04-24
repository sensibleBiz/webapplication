"use client";

import {
  Box,
  Container,
  Heading,
  SimpleGrid,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Input,
  Text,
  VStack,
  Select,
  FormErrorMessage,
} from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import firebase_app from "@/firebase/config";
const db = getFirestore(firebase_app);
import {
  addDoc,
  collection,
  doc,
  getFirestore,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";
import { useRouter } from "next/navigation";
import { getNextOrderId, getTodayDate } from "@/utils/helperFunctions";
import axios from "axios";
import { STATE_WISE_CITIES, STATES_OBJECT } from "@/utils/constant";

const states = [
  {
    code: "AP",
    name: "Andhra Pradesh",
    cities: ["Visakhapatnam", "Vijayawada", "Guntur"],
  },
  {
    code: "AR",
    name: "Arunachal Pradesh",
    cities: ["Itanagar", "Tawang", "Pasighat"],
  },
  { code: "AS", name: "Assam", cities: ["Guwahati", "Silchar", "Dibrugarh"] },
  { code: "BR", name: "Bihar", cities: ["Patna", "Gaya", "Bhagalpur"] },
  { code: "CT", name: "Chhattisgarh", cities: ["Raipur", "Bilaspur", "Durg"] },
  { code: "GA", name: "Goa", cities: ["Panaji", "Margao", "Vasco da Gama"] },
  { code: "GJ", name: "Gujarat", cities: ["Ahmedabad", "Surat", "Vadodara"] },
  { code: "HR", name: "Haryana", cities: ["Gurugram", "Faridabad", "Panipat"] },
  {
    code: "HP",
    name: "Himachal Pradesh",
    cities: ["Shimla", "Manali", "Dharamshala"],
  },
  {
    code: "JH",
    name: "Jharkhand",
    cities: ["Ranchi", "Jamshedpur", "Dhanbad"],
  },
  {
    code: "KA",
    name: "Karnataka",
    cities: ["Bengaluru", "Mysuru", "Mangaluru"],
  },
  {
    code: "KL",
    name: "Kerala",
    cities: ["Thiruvananthapuram", "Kochi", "Kozhikode"],
  },
  {
    code: "MP",
    name: "Madhya Pradesh",
    cities: ["Bhopal", "Indore", "Gwalior"],
  },
  { code: "MH", name: "Maharashtra", cities: ["Mumbai", "Pune", "Nagpur"] },
  { code: "MN", name: "Manipur", cities: ["Imphal", "Thoubal", "Bishnupur"] },
  { code: "ML", name: "Meghalaya", cities: ["Shillong", "Tura", "Jowai"] },
  { code: "MZ", name: "Mizoram", cities: ["Aizawl", "Lunglei", "Serchhip"] },
  { code: "NL", name: "Nagaland", cities: ["Kohima", "Dimapur", "Mokokchung"] },
  {
    code: "OR",
    name: "Odisha",
    cities: ["Bhubaneswar", "Cuttack", "Rourkela"],
  },
  { code: "PB", name: "Punjab", cities: ["Amritsar", "Ludhiana", "Jalandhar"] },
  { code: "RJ", name: "Rajasthan", cities: ["Jaipur", "Udaipur", "Jodhpur"] },
  { code: "SK", name: "Sikkim", cities: ["Gangtok", "Namchi", "Pelling"] },
  {
    code: "TN",
    name: "Tamil Nadu",
    cities: ["Chennai", "Coimbatore", "Madurai"],
  },
  {
    code: "TS",
    name: "Telangana",
    cities: ["Hyderabad", "Warangal", "Nizamabad"],
  },
  {
    code: "TR",
    name: "Tripura",
    cities: ["Agartala", "Dharmanagar", "Udaipur"],
  },
  {
    code: "UP",
    name: "Uttar Pradesh",
    cities: ["Lucknow", "Kanpur", "Varanasi"],
  },
  {
    code: "UK",
    name: "Uttarakhand",
    cities: ["Dehradun", "Haridwar", "Nainital"],
  },
  {
    code: "WB",
    name: "West Bengal",
    cities: ["Kolkata", "Siliguri", "Durgapur"],
  },
  {
    code: "AN",
    name: "Andaman and Nicobar Islands",
    cities: ["Port Blair", "Car Nicobar", "Diglipur"],
  },
  { code: "CH", name: "Chandigarh", cities: ["Chandigarh"] },
  {
    code: "DN",
    name: "Dadra and Nagar Haveli and Daman and Diu",
    cities: ["Silvassa", "Daman", "Diu"],
  },
  { code: "DL", name: "Delhi", cities: ["New Delhi", "Dwarka", "Saket"] },
  {
    code: "JK",
    name: "Jammu and Kashmir",
    cities: ["Srinagar", "Jammu", "Anantnag"],
  },
  { code: "LA", name: "Ladakh", cities: ["Leh", "Kargil"] },
  {
    code: "LD",
    name: "Lakshadweep",
    cities: ["Kavaratti", "Agatti", "Minicoy"],
  },
  {
    code: "PY",
    name: "Puducherry",
    cities: ["Puducherry", "Karaikal", "Mahe"],
  },
];

export default function CheckoutPage() {
  const [subTotal, setSubTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [coupounCodeList, setCoupounCodeList] = useState([]);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [errors, setErrors] = useState({});
  const [cityList, setCityList] = useState([]);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    mobileNumber: "",
  });

  const cartItems = useSelector((state) => state.cart.cartItems);
  const shipping = 250;
  const transactionId = `MTI${Date.now()}`;
  const merchantUserId = `MUI${Date.now()}`;
  // const merchantId = "PGTESTPAYUAT131";
  const merchantId = "M18CLSPZK1MZ";

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "COUPON_CODE"),
      (querySnapshot) => {
        const fetchedData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setCoupounCodeList(fetchedData);
      }
    );
    return () => unsubscribe(); // Clean up the subscription
  }, []);

  const applyCoupon = () => {
    const selectedCoupon = coupounCodeList.find(
      (coupon) => coupon.codeValue === couponCode && coupon.isActive
    );

    if (selectedCoupon) {
      // Calculate the discount amount up to the max discount limit
      const calculatedDiscount = Math.min(
        selectedCoupon?.maxDiscountAmt,
        subTotal
      );
      setDiscount(calculatedDiscount);
      // alert(`Coupon applied! You got a discount of Rs.${calculatedDiscount}`);
    } else {
      alert(`Coupon ${couponCode} is not valid or inactive. Please try again.`);
      setDiscount(0); // Reset discount if the coupon is invalid or inactive
    }
  };

  useEffect(() => {
    setSubTotal(
      cartItems?.reduce((sum, item) => sum + item.price * item.quantity, 0)
    );
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setErrors({ ...errors, [name]: "" });

    // Update city list if state changes
    if (name === "state") {
      const selectedCities = STATE_WISE_CITIES[value] || [];
      setCityList(selectedCities);
      // const selectedState = states.find((state) => state.code === value);
      // setCityList(selectedState ? selectedState.cities : []);
      setFormData((prevData) => ({
        ...prevData,
        city: "", // Reset city when state changes
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required.";
    if (!formData.lastName.trim())
      newErrors.lastName = "Last name is required.";
    if (!formData.email.trim()) newErrors.email = "Email is required.";
    if (!formData.mobileNumber.trim())
      newErrors.mobileNumber = "Mobile Number is required.";
    if (!formData.address.trim()) newErrors.address = "Address is required.";
    if (!formData.state) newErrors.state = "State is required.";
    if (!formData.city) newErrors.city = "City is required.";
    if (!formData.zipCode.trim()) newErrors.zipCode = "ZIP code is required.";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0; // Return true if no errors
  };

  const handleSubmit = async () => {
    if (validateForm()) {
      try {
        setLoading(true);
        await addOrder();
        await handlePayment();
        setLoading(false);
        // router.push('/orderStatus');
      } catch (error) {
        alert("Something went wrong,try again");
        console.error(error);
      }
      // console.log('Form submitted:', formData);
      // Perform submit action here
    }
    // Add form submission logic here
  };

  const total = subTotal + shipping - discount;

  const addOrder = async () => {
    try {
      const orderId = await getNextOrderId();
      const newOrder = {
        deliveryCharges: shipping,
        discount: discount,
        couponCode: couponCode,
        finalAmt: total,
        orderAt: Date.now(),
        orderDate: getTodayDate(),
        orderId: orderId,
        orderList: [...cartItems],
        paymentStatus: false,
        status: "Pending",
        subTotal: subTotal,
        transactionId: transactionId,
        userdetails: formData,
      };

      // Reference to the ORDERS collection
      const ordersRef = collection(db, "ORDERS");

      // Add the new document
      const docRef = await addDoc(ordersRef, newOrder);

      // Update the document to include the Firebase-generated ID
      const docId = docRef.id;
      await updateDoc(doc(db, "ORDERS", docId), {
        id: docId,
      });

      console.log("Order added with ID:", docId);
    } catch (error) {
      console.error("Error adding order:", error);
    }
  };

  const handlePayment = async () => {
    // http://localhost:3000/orderStatus
    // https://sensibleconnect.vercel.app/orderStatus
    const data = {
      merchantId: merchantId,
      merchantTransactionId: transactionId,
      merchantUserId: merchantUserId,
      amount: total * 100,
      // redirectUrl: "http://localhost:3000/orderStatus",
      redirectUrl: "https://sensible.biz/orderStatus",
      redirectMode: "REDIRECT",
      callbackUrl: "https://sensible.biz/orderStatus",
      // callbackUrl: "http://localhost:3000/orderStatus",
      mobileNumber: formData?.mobileNumber?.toString(),
      type: "PAY_PAGE",
    };
    localStorage.setItem("transactionId", transactionId);
    try {
      await axios
        // .post("https://asia-south1-sensiblebizpro.cloudfunctions.net/PhonePeAPI/payAPI",data)
        .post(
          "https://asia-south1-uvpixcel.cloudfunctions.net/Phonepe-PayAPI/payAPI",
          data
        )
        .then((response) => {
          if (
            response.data &&
            response.data.data.instrumentResponse.redirectInfo.url
          ) {
            window.location.href =
              response.data.data.instrumentResponse.redirectInfo.url;
          }
        });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Container maxW="container.xl" py={8}>
      <Heading as="h1" mb={8}>
        Checkout
      </Heading>
      <SimpleGrid columns={[1, null, 2]} spacing={8}>
        <Box bg="white" p={6} borderRadius="md" boxShadow="md">
          <Heading as="h2" size="lg" mb={4}>
            Shipping Address
          </Heading>
          <VStack spacing={4} align="stretch">
            <SimpleGrid columns={[1, 2]} spacing={4}>
              <FormControl isRequired isInvalid={!!errors.firstName}>
                <FormLabel>First Name</FormLabel>
                <Input
                  name="firstName"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={handleInputChange}
                />
                <FormErrorMessage>{errors.firstName}</FormErrorMessage>
              </FormControl>
              <FormControl isRequired isInvalid={!!errors.lastName}>
                <FormLabel>Last Name</FormLabel>
                <Input
                  name="lastName"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={handleInputChange}
                />
                <FormErrorMessage>{errors.lastName}</FormErrorMessage>
              </FormControl>
            </SimpleGrid>
            <FormControl isRequired isInvalid={!!errors.email}>
              <FormLabel>Email</FormLabel>
              <Input
                name="email"
                type="email"
                placeholder="john.doe@example.com"
                value={formData.email}
                onChange={handleInputChange}
              />
              <FormErrorMessage>{errors.email}</FormErrorMessage>
            </FormControl>
            <FormControl isRequired isInvalid={!!errors.mobileNumber}>
              <FormLabel>Mobile Number</FormLabel>
              <Input
                name="mobileNumber"
                placeholder="+91 9876543210"
                value={formData.mobileNumber}
                onChange={handleInputChange}
              />
              <FormErrorMessage>{errors.mobileNumber}</FormErrorMessage>
            </FormControl>
            <FormControl isRequired isInvalid={!!errors.address}>
              <FormLabel>Full Address</FormLabel>
              <Input
                name="address"
                placeholder="123 Main St"
                value={formData.address}
                onChange={handleInputChange}
              />
              <FormErrorMessage>{errors.address}</FormErrorMessage>
            </FormControl>
            <SimpleGrid columns={[1, 2]} spacing={4}>
              <FormControl isRequired isInvalid={!!errors.state}>
                <FormLabel>State</FormLabel>
                <Select
                  name="state"
                  placeholder="Select state"
                  value={formData.state}
                  onChange={handleInputChange}
                >
                  {STATES_OBJECT?.map((state) => (
                    <option key={state.value} value={state.value}>
                      {state.name}
                    </option>
                  ))}
                </Select>
                <FormErrorMessage>{errors.state}</FormErrorMessage>
              </FormControl>
              <FormControl isRequired isInvalid={!!errors.city}>
                <FormLabel>City</FormLabel>
                <Select
                  name="city"
                  placeholder="Select city"
                  value={formData.city}
                  onChange={handleInputChange}
                  isDisabled={!formData.state}
                >
                  {cityList?.map((city, index) => (
                    <option key={index} value={city.value}>
                      {city.label}
                    </option>
                  ))}
                </Select>
                <FormErrorMessage>{errors.city}</FormErrorMessage>
              </FormControl>
            </SimpleGrid>
            <SimpleGrid columns={[1, 2]} spacing={4}>
              <FormControl isRequired isInvalid={!!errors.zipCode}>
                <FormLabel>ZIP Code</FormLabel>
                <Input
                  name="zipCode"
                  placeholder="123456"
                  value={formData.zipCode}
                  onChange={handleInputChange}
                />
                <FormErrorMessage>{errors.zipCode}</FormErrorMessage>
              </FormControl>
            </SimpleGrid>
          </VStack>
        </Box>
        <Box bg="white" p={6} borderRadius="md" boxShadow="md">
          <VStack spacing={4} align="stretch">
            <Text fontSize="xl" fontWeight="semibold">
              Order Summary
            </Text>
            <Flex justify="space-between">
              <Text>Subtotal</Text>
              <Text>Rs.{subTotal.toFixed(2)}</Text>
            </Flex>
            <Flex justify="space-between">
              <Text>Shipping</Text>
              <Text>Rs.{shipping.toFixed(2)}</Text>
            </Flex>
            <FormControl>
              <FormLabel>Coupon Code</FormLabel>
              <Flex>
                <Input
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Enter coupon code"
                  mr={2}
                />
                <Button onClick={applyCoupon} colorScheme="blue">
                  Apply
                </Button>
              </Flex>
            </FormControl>
            {discount > 0 && (
              <Flex justify="space-between" color="green.500">
                <Text>Discount</Text>
                <Text>-Rs.{discount.toFixed(2)}</Text>
              </Flex>
            )}
            <Flex justify="space-between" fontWeight="semibold" fontSize="lg">
              <Text>Total</Text>
              <Text className="text-2xl font-bold">
                Rs.
                <span className="text-3xl">{Math.floor(total)}</span>
                <span className="text-xl">
                  .{(total % 1).toFixed(2).split(".")[1]}
                </span>
              </Text>
            </Flex>
            <Button
              colorScheme="blue"
              size="lg"
              onClick={handleSubmit}
              loadingText="Proceding for payment"
              isLoading={loading}
              disabled={loading}
            >
              Proceed to Payment
            </Button>
          </VStack>
        </Box>
      </SimpleGrid>
    </Container>
  );
}
