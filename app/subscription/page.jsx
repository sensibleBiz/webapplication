"use client";

import { useState, useCallback, useEffect, useMemo } from "react";
import {
  Box,
  Container,
  Heading,
  Button,
  Input,
  InputGroup,
  InputLeftElement,
  FormControl,
  FormLabel,
  FormErrorMessage,
  VStack,
  Text,
  useToast,
  SimpleGrid,
  Card,
  CardBody,
  Flex,
  Icon,
  useBreakpointValue,
  Spinner,
  Radio,
  RadioGroup,
  Stack,
  Collapse,
  Badge,
  List,
  ListItem,
} from "@chakra-ui/react";
import { PhoneIcon, CheckCircleIcon, SearchIcon } from "@chakra-ui/icons";
import axios from "axios";
import { RxCrossCircled } from "react-icons/rx";
import { ChevronDown, ChevronUp } from "lucide-react";

const MOBILE_REGEX = /^[6-9]\d{9}$/;
const OTP_LENGTH = 6;

const LOGIN_VERIFY_BASE =
  "https://login-varification-401022448274.asia-south1.run.app";
const PAYMENT_BASE =
  "https://asia-south1-sconnect-pos.cloudfunctions.net/Phonepe-PayAPI/subscription";

const MERCHANT_ID = "M18CLSPZK1MZ";
// const MERCHANT_ID = "PGTESTPAYUAT131";

const DEFAULT_PLANS = [
  { months: 6, label: "6 Months", amount: 2200, platformFees: 0, totalPayable: 2200 },
  { months: 12, label: "12 Months", amount: 4000, platformFees: 0, totalPayable: 4000 },
];

const SUBSCRIPTION_SESSION_KEY = "subscription_login_session";

function parseMonthsFromTitle(title) {
  if (!title || typeof title !== "string") return 6;
  const m = title.match(/(\d+)\s*month/i);
  return m ? parseInt(m[1], 10) : 6;
}

function getStoredSession() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SUBSCRIPTION_SESSION_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (data?.userId && data?.mobile) return data;
    return null;
  } catch (_) {
    return null;
  }
}

function clearStoredSession() {
  if (typeof window !== "undefined") localStorage.removeItem(SUBSCRIPTION_SESSION_KEY);
}

export default function SubscriptionPage() {
  const toast = useToast();
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  const [mobileError, setMobileError] = useState("");
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [userId, setUserId] = useState("");
  const [outlets, setOutlets] = useState([]);
  const [selectedOutlet, setSelectedOutlet] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [outletSearch, setOutletSearch] = useState("");
  const [showOutletDetails, setShowOutletDetails] = useState(false);

  const containerMaxW = useBreakpointValue({
    base: "100%",
    md: "xl",
    lg: "2xl",
  });
  const cardColumns = useBreakpointValue({ base: 1, sm: 2, lg: 2 });

  const filteredOutlets = useMemo(() => {
    const q = (outletSearch || "").trim().toLowerCase();
    if (!q) return outlets;
    return outlets.filter((outlet) => {
      const name = (outlet.name ?? outlet.outletName ?? outlet.title ?? "").toLowerCase();
      const branch = (outlet.branch ?? "").toLowerCase();
      const address = (outlet.address ?? "").toLowerCase();
      const location = (outlet.location ?? "").toLowerCase();
      return name.includes(q) || branch.includes(q) || address.includes(q) || location.includes(q);
    });
  }, [outlets, outletSearch]);

  const validateMobile = useCallback((value) => {
    const v = (value || "").replace(/\D/g, "");
    if (!v) return "Mobile number is required";
    if (v.length !== 10) return "Enter exactly 10 digits";
    if (!MOBILE_REGEX.test(v)) return "Enter a valid 10-digit mobile number";
    return "";
  }, []);

  const handleMobileChange = (e) => {
    const v = e.target.value.replace(/\D/g, "").slice(0, 10);
    setMobile(v);
    setMobileError(validateMobile(v));
  };

  const sendOtp = async () => {
    const err = validateMobile(mobile);
    if (err) {
      setMobileError(err);
      return;
    }
    setLoading(true);
    setMobileError("");
    try {
      const mobileWithCountryCode = `91${mobile}`;
      const url = `${LOGIN_VERIFY_BASE}/sendVarificationCode?mobile=${mobileWithCountryCode}`;
      const res = await axios.get(url);
      if (res?.data?.status === true && res?.data?.data?.userId) {
        console.log(res.data.data);
        setUserId(res.data.data.userId);
        setStep(2);
        setOtp("");
        setOtpError("");
        toast({
          title: "OTP Sent",
          description: res.data.message || "Verification code sent.",
          status: "success",
          duration: 4000,
          isClosable: true,
        });
      } else {
        toast({
          title: "Failed",
          description:
            res?.data?.message || "User not found. Please try again.",
          status: "error",
          duration: 4000,
          isClosable: true,
        });
      }
    } catch (err) {
      toast({
        title: "Error",
        description:
          err?.response?.data?.message ||
          "Something went wrong. Please try again.",
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    const code = otp.replace(/\D/g, "");
    if (code.length !== OTP_LENGTH) {
      setOtpError(`Enter ${OTP_LENGTH} digit OTP`);
      return;
    }
    setLoading(true);
    setOtpError("");
    try {
      const url = `${LOGIN_VERIFY_BASE}/verifyCode?userId=${encodeURIComponent(userId)}&code=${encodeURIComponent(code)}`;
      const res = await axios.get(url);
      if (res?.data?.status === true) {
        console.log(res.data.data);
        const inner = res?.data?.data;
        const list = Array.isArray(inner?.data)
          ? inner.data
          : Array.isArray(inner)
            ? inner
            : [];
        setOutlets(list);
        try {
          localStorage.setItem(
            SUBSCRIPTION_SESSION_KEY,
            JSON.stringify({ userId, mobile, outlets: list })
          );
        } catch (_) {}
        toast({
          title: "Verified",
          description: res.data.message || "Login verified.",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
        setStep(3);
      } else {
        toast({
          title: "Verification Failed",
          description: res?.data?.message || "Code expired or invalid.",
          status: "error",
          duration: 4000,
          isClosable: true,
        });
      }
    } catch (err) {
      toast({
        title: "Error",
        description:
          err?.response?.data?.message ||
          "Verification failed. Please try again.",
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOutlet = (outlet) => {
    setSelectedOutlet(outlet);
    setStep(4);
    setSelectedPlan(null);
    setShowOutletDetails(false);
  };

  const outletPlans = (() => {
    const sub = selectedOutlet?.subscription;
    if (Array.isArray(sub) && sub.length > 0) {
      return sub
        .map((s) => {
          const months = parseMonthsFromTitle(s.title);
          const amount = typeof s.amount === "number" ? s.amount : 0;
          const platformFees = typeof s.payablePlatformFees === "number" ? s.payablePlatformFees : 0;
          const totalPayable = typeof s.totalPayble === "number" ? s.totalPayble : amount + platformFees;
          return {
            months,
            label: s.title || `${months} Months`,
            amount: amount || (months === 12 ? 4000 : 2200),
            platformFees,
            totalPayable: totalPayable || amount + platformFees,
          };
        })
        .filter((p) => p.months > 0);
    }
    return DEFAULT_PLANS;
  })();

  useEffect(() => {
    const session = getStoredSession();
    if (session?.userId && session?.mobile) {
      setUserId(session.userId);
      setMobile(session.mobile);
      setOutlets(Array.isArray(session.outlets) ? session.outlets : []);
      setStep(3);
    }
  }, []);

  const handleLogout = useCallback(() => {
    clearStoredSession();
    setStep(1);
    setMobile("");
    setMobileError("");
    setOtp("");
    setOtpError("");
    setUserId("");
    setOutlets([]);
    setSelectedOutlet(null);
    setSelectedPlan(null);
    toast({
      title: "Logged out",
      description: "You have been logged out.",
      status: "info",
      duration: 2000,
      isClosable: true,
    });
  }, [toast]);

  const isDealerOrNoPlans =
    selectedOutlet &&
    (!selectedOutlet.subscription || selectedOutlet.subscription.length === 0);

  // const isDealerOrNoPlans = false;

  const handleProceedToPayment = async () => {
    if (!selectedPlan) {
      toast({
        title: "Select a plan",
        description: "Please choose a subscription plan.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }
    const amountRupees = selectedPlan.totalPayable ?? selectedPlan.amount;
    const amountPaise = Math.round(Number(amountRupees) * 100);
    const transactionId = `SUB${Date.now()}`;
    const merchantUserId = userId || `MUI${Date.now()}`;
    // const redirectUrl = "http://localhost:3000/subscription/success";
    const redirectUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/subscription/success`
        : "https://sensible.biz/subscription/success";
    console.log(redirectUrl);
    const serial = selectedOutlet?.devices?.[0]?.deviceId ?? "";

    localStorage.setItem(
      "subscription_pending",
      JSON.stringify({
        merchantId: MERCHANT_ID,
        merchantTransactionId: transactionId,
        outletId: selectedOutlet?.outletId ?? selectedOutlet?.id ?? "",
        amount: amountPaise,
        userId: merchantUserId,
        serial,
        duration: selectedPlan.months,
        mobile: `91${mobile}`,
        outlet: selectedOutlet,
        plan: selectedPlan,
      }),
    );
    setStep(5);
    setLoading(true);
    try {
      const data = {
        merchantId: MERCHANT_ID,
        merchantTransactionId: transactionId,
        merchantUserId,
        amount: amountPaise,
        redirectUrl,
        redirectMode: "REDIRECT",
        callbackUrl: redirectUrl,
      };
      const res = await axios.post(`${PAYMENT_BASE}/payAPI`, data);
      console.log(res.data);
      const redirectInfo = res?.data?.data?.instrumentResponse?.redirectInfo;
      if (redirectInfo?.url) {
        console.log(redirectInfo);
        if (redirectInfo.method === "GET") {
          window.location.href = redirectInfo.url;
        } else {
          const form = document.createElement("form");
          form.method = redirectInfo.method || "POST";
          form.action = redirectInfo.url;
          document.body.appendChild(form);
          form.submit();
        }
      } else {
        toast({
          title: "Payment initiation failed",
          status: "error",
          isClosable: true,
        });
        setStep(4);
      }
    } catch (err) {
      toast({
        title: "Payment error",
        description:
          err?.response?.data?.message ||
          err?.message ||
          "Could not open payment gateway.",
        status: "error",
        isClosable: true,
      });
      setStep(4);
    } finally {
      setLoading(false);
    }
  };

  const renderStepIndicator = () => (
    <Flex gap={2} justify="center" flexWrap="wrap" mb={6}>
      {[1, 2, 3, 4, 5].map((s) => (
        <Flex
          key={s}
          align="center"
          justify="center"
          w={{ base: 8, md: 10 }}
          h={{ base: 8, md: 10 }}
          borderRadius="full"
          bg={step >= s ? "blue.500" : "gray.200"}
          color={step >= s ? "white" : "gray.600"}
          fontWeight="semibold"
          fontSize="sm"
        >
          {s}
        </Flex>
      ))}
    </Flex>
  );

  return (
    <Box
      minH="100vh"
      py={{ base: 6, md: 10 }}
      px={{ base: 3, md: 4 }}
      bg="gray.50"
    >
      <Container maxW={containerMaxW} centerContent>
        <Heading
          as="h1"
          size={{ base: "lg", md: "xl" }}
          mb={2}
          textAlign="center"
        >
          Sensible Subscriptions At One Place
        </Heading>
        <Text
          color="gray.600"
          mb={4}
          textAlign="center"
          fontSize={{ base: "sm", md: "md" }}
        >
          Login and choose your outlet and plan
        </Text>
        {renderStepIndicator()}

        {/* Step 1: Mobile */}
        {step === 1 && (
          <Card w="100%" maxW="md" shadow="md" borderRadius="lg">
            <CardBody>
              <VStack spacing={4} align="stretch">
                <FormControl isInvalid={!!mobileError}>
                  <FormLabel>Registered Mobile Number</FormLabel>
                  <InputGroup size="lg">
                    <InputLeftElement pointerEvents="none">
                      <PhoneIcon color="gray.400" />
                    </InputLeftElement>
                    <Input
                      pl={10}
                      placeholder="Enter 10 digit mobile number"
                      value={mobile}
                      onChange={handleMobileChange}
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                    />
                  </InputGroup>
                  <FormErrorMessage>{mobileError}</FormErrorMessage>
                </FormControl>
                <Button
                  colorScheme="blue"
                  size="lg"
                  w="full"
                  onClick={sendOtp}
                  isLoading={loading}
                  loadingText="Sending OTP..."
                  isDisabled={!!mobileError || mobile.length !== 10}
                >
                  Send OTP
                </Button>
              </VStack>
            </CardBody>
          </Card>
        )}

        {/* Step 2: OTP Verify */}
        {step === 2 && (
          <Card w="100%" maxW="md" shadow="md" borderRadius="lg">
            <CardBody>
              <VStack spacing={4} align="stretch">
                <Text fontSize="sm" color="gray.600">
                  OTP sent to device linked with +91 {mobile}
                </Text>
                <FormControl isInvalid={!!otpError}>
                  <FormLabel>Enter OTP</FormLabel>
                  <Input
                    placeholder="Enter 6 digit OTP"
                    value={otp}
                    onChange={(e) => {
                      const v = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, OTP_LENGTH);
                      setOtp(v);
                      setOtpError(
                        v.length === OTP_LENGTH
                          ? ""
                          : `Enter ${OTP_LENGTH} digit OTP`,
                      );
                    }}
                    type="tel"
                    inputMode="numeric"
                    maxLength={OTP_LENGTH}
                    size="lg"
                  />
                  <FormErrorMessage>{otpError}</FormErrorMessage>
                </FormControl>
                <Button
                  colorScheme="blue"
                  size="lg"
                  w="full"
                  onClick={verifyOtp}
                  isLoading={loading}
                  loadingText="Verifying..."
                  isDisabled={otp.replace(/\D/g, "").length !== OTP_LENGTH}
                >
                  Verify OTP
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setStep(1)}>
                  Change number
                </Button>
              </VStack>
            </CardBody>
          </Card>
        )}

        {/* Step 3: Outlets */}
        {step === 3 && (
          <Box w="100%">
            <Flex justify="space-between" align="center" mb={4} flexWrap="wrap" gap={2}>
              <Heading size="md">Select an outlet</Heading>
              <Text fontSize="sm" color="gray.600">
                Logged in as +91 {mobile}
              </Text>
              <Button
                size="sm"
                variant="outline"
                colorScheme="red"
                leftIcon={<RxCrossCircled />}
                onClick={handleLogout}
              >
                Logout
              </Button>
            </Flex>
            {outlets.length === 0 ? (
              <Card>
                <CardBody>
                  <Text>No outlets found for this number.</Text>
                </CardBody>
              </Card>
            ) : (
              <>
                <InputGroup size="md" mb={4} maxW="md">
                  <InputLeftElement pointerEvents="none">
                    <SearchIcon color="gray.400" />
                  </InputLeftElement>
                  <Input
                    placeholder="Search outlets by name or branch..."
                    value={outletSearch}
                    onChange={(e) => setOutletSearch(e.target.value)}
                    bg="white"
                  />
                </InputGroup>
                <SimpleGrid columns={cardColumns} spacing={4}>
                {filteredOutlets.map((outlet, idx) => {
                  const id = outlet.outletId ?? outlet.id ?? outlet.uid ?? idx;
                  const name =
                    outlet.name ??
                    outlet.outletName ??
                    outlet.title ??
                    `Outlet ${idx + 1}`;
                  const subtitle =
                    [outlet.branch, outlet.address, outlet.location]
                      .filter(Boolean)
                      .join(" • ") || "";
                  const isActive = outlet?.active;
                  return (
                    <Card
                      key={id}
                      cursor="pointer"
                      onClick={() => handleSelectOutlet(outlet)}
                      _hover={{ shadow: "lg", borderColor: "blue.400" }}
                      borderWidth="2px"
                      borderColor="transparent"
                      transition="all 0.2s"
                    >
                      <CardBody>
                        <Flex align="center" gap={3}>
                          {isActive ? (
                            <Icon
                              as={CheckCircleIcon}
                              color="green.500"
                              boxSize={6}
                            />
                          ) : (
                            <Icon
                              as={RxCrossCircled}
                              color="red.500"
                              boxSize={6}
                            />
                          )}

                          <Box>
                            <Text fontWeight="semibold">{name}</Text>
                            {subtitle && (
                              <Text
                                fontSize="sm"
                                color="gray.600"
                                noOfLines={2}
                              >
                                {subtitle}
                              </Text>
                            )}
                            <Text fontSize="sm" color="gray.600" noOfLines={2}>
                              Created:
                              {outlet?.createdDate ?? "No date available"}
                            </Text>
                            <Text fontSize="sm" color="gray.600" noOfLines={2}>
                              Renewal:
                              {outlet?.renewalDate ?? "No date available"}
                            </Text>
                          </Box>
                        </Flex>
                      </CardBody>
                    </Card>
                  );
                })}
              </SimpleGrid>
              {outletSearch.trim() && filteredOutlets.length === 0 && (
                <Text color="gray.500" py={4}>
                  No outlets match your search.
                </Text>
              )}
            </>
            )}
          </Box>
        )}

        {/* Step 4: Plan selection */}
        {step === 4 && (
          <Box w="100%" maxW="lg">
            <Heading size="md" mb={2}>
              Choose subscription plan
            </Heading>
            <Text fontSize="sm" color="gray.600" mb={4}>
              {selectedOutlet?.name ??
                selectedOutlet?.outletName ??
                "Selected outlet"}
              {selectedOutlet?.renewalDate &&
                ` • Renewal: ${selectedOutlet.renewalDate}`}
            </Text>

            {/* More outlet details (expandable) */}
            <Card mb={4} variant="outline" borderColor="gray.200">
              <Button
                variant="ghost"
                w="full"
                justifyContent="space-between"
                size="md"
                fontWeight="medium"
                onClick={() => setShowOutletDetails((p) => !p)}
                aria-expanded={showOutletDetails}
                aria-controls="outlet-details-content"
                id="outlet-details-toggle"
                rightIcon={
                  showOutletDetails ? (
                    <ChevronUp boxSize={5} aria-hidden />
                  ) : (
                    <ChevronDown boxSize={5} aria-hidden />
                  )
                }
                _hover={{ bg: "gray.50" }}
              >
                More outlet details
              </Button>
              <Collapse in={showOutletDetails} animateOpacity>
                <Box id="outlet-details-content" role="region" aria-labelledby="outlet-details-toggle" px={4} pb={4} pt={0}>
                  <CardBody pt={0} px={0} pb={0}>
                    <VStack align="stretch" spacing={3}>
                      <Flex gap={4} flexWrap="wrap">
                        <Box>
                          <Text fontSize="xs" color="gray.500" textTransform="uppercase" letterSpacing="wider" mb={1}>
                            Multi counter
                          </Text>
                          <Badge colorScheme={selectedOutlet?.multiCounter ? "green" : "gray"} size="sm">
                            {selectedOutlet?.multiCounter === true ? "Yes" : "No"}
                          </Badge>
                        </Box>
                        <Box>
                          <Text fontSize="xs" color="gray.500" textTransform="uppercase" letterSpacing="wider" mb={1}>
                            Multi shift
                          </Text>
                          <Badge colorScheme={selectedOutlet?.multiShift ? "green" : "gray"} size="sm">
                            {selectedOutlet?.multiShift === true ? "Yes" : "No"}
                          </Badge>
                        </Box>
                      </Flex>
                      <Box>
                        <Text fontSize="xs" color="gray.500" textTransform="uppercase" letterSpacing="wider" mb={2}>
                          Devices ({Array.isArray(selectedOutlet?.devices) ? selectedOutlet.devices.length : 0})
                        </Text>
                        {Array.isArray(selectedOutlet?.devices) && selectedOutlet.devices.length > 0 ? (
                          <List spacing={2}>
                            {selectedOutlet.devices.map((device, idx) => {
                              const serial = device?.posSerial || device?.deviceId || "—";
                              const isActive = device?.active === true;
                              return (
                                <ListItem key={device?.deviceId ?? idx} display="flex" alignItems="center" gap={2} flexWrap="wrap">
                                  <Text as="span" fontFamily="mono" fontSize="sm">
                                    {serial}
                                  </Text>
                                  <Badge colorScheme={isActive ? "green" : "red"} fontSize="xs">
                                    {isActive ? "Active" : "Inactive"}
                                  </Badge>
                                  {device?.posModel ? (
                                    <Text as="span" fontSize="xs" color="gray.500">
                                      {device.posModel}
                                    </Text>
                                  ) : null}
                                </ListItem>
                              );
                            })}
                          </List>
                        ) : (
                          <Text fontSize="sm" color="gray.500">
                            No devices linked
                          </Text>
                        )}
                      </Box>
                    </VStack>
                  </CardBody>
                </Box>
              </Collapse>
            </Card>

            {isDealerOrNoPlans ? (
              <Card mb={4} borderColor="orange.200" borderWidth="1px">
                <CardBody>
                  <Text color="orange.700" fontWeight="medium">
                    {selectedOutlet?.message || "Please Contact Dealer!"}
                  </Text>
                  <Text fontSize="sm" color="gray.600" mt={2}>
                    Subscription renewal for this outlet is managed by your
                    dealer.
                  </Text>
                </CardBody>
              </Card>
            ) : (
              <>
                <Card mb={4}>
                  <CardBody>
                    <RadioGroup
                      value={selectedPlan ? String(selectedPlan.months) : ""}
                      onChange={(v) =>
                        setSelectedPlan(
                          outletPlans.find((p) => String(p.months) === v),
                        )
                      }
                    >
                      <Stack spacing={3}>
                        {outletPlans.map((plan) => {
                          const isSelected = selectedPlan?.months === plan.months;
                          const hasFees = Number(plan.platformFees) > 0;
                          return (
                            <Card
                              key={plan.months}
                              cursor="pointer"
                              onClick={() => setSelectedPlan(plan)}
                              borderWidth="2px"
                              borderColor={isSelected ? "blue.500" : "gray.200"}
                              bg={isSelected ? "blue.50" : "white"}
                            >
                              <CardBody py={3}>
                                <Flex align="flex-start" justify="space-between" gap={3} flexWrap="wrap">
                                  <Radio value={String(plan.months)}>{plan.label}</Radio>
                                  <Box textAlign="right">
                                    {hasFees ? (
                                      <VStack align="flex-end" spacing={0} gap={0}>
                                        {/* <Text fontSize="sm" color="gray.600">
                                          ₹{Number(plan.amount).toLocaleString("en-IN")} + ₹{Number(plan.platformFees).toLocaleString("en-IN")} fees
                                        </Text> */}
                                        <Text fontWeight="bold" fontSize="md">
                                          ₹{Number(plan.totalPayable ?? plan.amount).toLocaleString("en-IN")}
                                        </Text>
                                      </VStack>
                                    ) : (
                                      <Text fontWeight="bold">₹{Number(plan.totalPayable ?? plan.amount).toLocaleString("en-IN")}</Text>
                                    )}
                                  </Box>
                                </Flex>
                              </CardBody>
                            </Card>
                          );
                        })}
                      </Stack>
                    </RadioGroup>
                  </CardBody>
                </Card>

                {selectedPlan && (
                  <Card mb={4} bg="blue.50" borderWidth="1px" borderColor="blue.200">
                    <CardBody py={3}>
                      <Text fontSize="xs" fontWeight="semibold" color="gray.600" textTransform="uppercase" letterSpacing="wider" mb={2}>
                        Amount breakup
                      </Text>
                      <VStack align="stretch" spacing={1} fontSize="sm">
                        <Flex justify="space-between">
                          <Text color="gray.600">Subscription amount</Text>
                          <Text>₹{Number(selectedPlan.amount).toLocaleString("en-IN")}</Text>
                        </Flex>
                        {Number(selectedPlan.platformFees) > 0 && (
                          <Flex justify="space-between">
                            <Text color="gray.600">Platform fees</Text>
                            <Text>₹{Number(selectedPlan.platformFees).toLocaleString("en-IN")}</Text>
                          </Flex>
                        )}
                        <Flex justify="space-between" pt={2} borderTopWidth="1px" borderColor="gray.200" fontWeight="semibold">
                          <Text>Total payable</Text>
                          <Text>₹{Number(selectedPlan.totalPayable ?? selectedPlan.amount).toLocaleString("en-IN")}</Text>
                        </Flex>
                      </VStack>
                    </CardBody>
                  </Card>
                )}
              </>
            )}
            <Flex gap={3} flexDirection={{ base: "column", sm: "row" }}>
              <Button
                variant="outline"
                flex={{ base: "none", sm: 1 }}
                width={{ base: "100%", sm: "auto" }}
                onClick={() => setStep(3)}
                size="md"
              >
                Back to outlets
              </Button>

              {!isDealerOrNoPlans && (
                <Button
                  colorScheme="blue"
                  flex={{ base: "none", sm: 1 }}
                  width={{ base: "100%", sm: "auto" }}
                  onClick={handleProceedToPayment}
                  isDisabled={!selectedPlan}
                  size="md"
                >
                  Proceed to Payment
                </Button>
              )}
            </Flex>
          </Box>
        )}

        {/* Step 5: Payment gateway redirect */}
        {step === 5 && (
          <Card w="100%" maxW="md" shadow="md">
            <CardBody>
              <VStack spacing={4}>
                <Spinner size="lg" />
                <Text>Redirecting to payment gateway...</Text>
                <Text fontSize="sm" color="gray.600">
                  Amount: ₹{Number(selectedPlan?.totalPayable ?? selectedPlan?.amount ?? 0).toLocaleString("en-IN")} ({selectedPlan?.months}{" "}
                  months)
                </Text>
              </VStack>
            </CardBody>
          </Card>
        )}
      </Container>
    </Box>
  );
}
