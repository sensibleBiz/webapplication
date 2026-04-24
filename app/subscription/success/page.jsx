"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  VStack,
  Spinner,
  useToast,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
} from "@chakra-ui/react";
import Link from "next/link";
import axios from "axios";

const PAYMENT_STATUS_URL =
  "https://asia-south1-sconnect-pos.cloudfunctions.net/Phonepe-PayAPI/subscription/payAPI/status";

export default function SubscriptionSuccessPage() {
  const toast = useToast();
  const [pending, setPending] = useState(null);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let mounted = true;
    const raw =
      typeof localStorage !== "undefined"
        ? localStorage.getItem("subscription_pending")
        : null;
    try {
      if (raw) setPending(JSON.parse(raw));
    } catch (_) {}

    const checkStatus = async () => {
      const rawData =
        typeof localStorage !== "undefined"
          ? localStorage.getItem("subscription_pending")
          : null;
      if (!rawData) {
        setLoading(false);
        setChecked(true);
        return;
      }
      let payload;
      try {
        payload = JSON.parse(rawData);
      } catch (_) {
        setLoading(false);
        setChecked(true);
        return;
      }
      const {
        merchantId,
        merchantTransactionId,
        outletId,
        amount,
        userId,
        serial,
        duration,
      } = payload;
      if (!merchantId || !merchantTransactionId) {
        setLoading(false);
        setChecked(true);
        return;
      }
      try {
        const res = await axios.post(PAYMENT_STATUS_URL, {
          merchantId: merchantId,
          // merchantId:"PGTESTPAYUAT131",
          merchantTransactionId,
          outletId: outletId || "",
          amount: amount ?? 0,
          userId: userId || "",
          serial: serial || "",
          duration: duration ?? 6,
        });
        if (mounted) {
          setStatus(res?.data ?? null);
        }
      } catch (err) {
        if (mounted) {
          setStatus({
            success: false,
            message:
              err?.response?.data?.message ||
              err?.message ||
              "Failed to check payment status.",
          });
          toast({
            title: "Status check failed",
            description:
              "We could not verify payment status. Please contact support if money was deducted.",
            status: "warning",
            duration: 5000,
            isClosable: true,
          });
        }
      } finally {
        if (mounted) {
          setLoading(false);
          setChecked(true);
        }
      }
    };

    checkStatus();
    return () => {
      mounted = false;
    };
  }, [toast]);

  const state = status?.data?.state ?? status?.state;
  console.log(state)
  const invoicePdf = status?.invoiceDetails?.invoiceUrl;
  const newRenwelDate = status?.invoiceDetails?.renewalDate;
  const isSuccess =
    status?.success === true && (state === "COMPLETED" || state === "SUCCESS");
  const isPending = state === "PENDING" || (status?.success === true && !state);
  const isFailed =
    status?.success === false || state === "FAILED" || state === "CANCELLED";

  return (
    <Box minH="100vh" py={16} px={4} bg="gray.50">
      <Container maxW="md" centerContent>
        <VStack spacing={6} textAlign="center">
          <Heading size="lg">Subscription Payment</Heading>

          {loading && !checked && (
            <VStack spacing={4}>
              <Spinner size="lg" />
              <Text color="gray.600">Checking payment status...</Text>
            </VStack>
          )}

          {checked && !loading && (
            <>
              {isSuccess && (
                <Alert
                  status="success"
                  borderRadius="md"
                  flexDirection="column"
                  alignItems="stretch"
                  textAlign="left"
                >
                  <AlertIcon />
                  <AlertTitle>Payment successful</AlertTitle>

                  <AlertDescription mb={3}>
                    Your subscription has been renewed successfully.
                  </AlertDescription>

                  {/* Renewal Date */}
                  {newRenwelDate && (
                    <Text fontSize="sm" color="gray.700" mb={2}>
                      <strong>Next Renewal Date:</strong>{" "}
                      {new Date(newRenwelDate).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })}
                    </Text>
                  )}

                  {/* Download Invoice */}
                  {invoicePdf && (
                    <Button
                      as="a"
                      href={invoicePdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="sm"
                      colorScheme="green"
                      mt={2}
                    >
                      Download Invoice
                    </Button>
                  )}
                </Alert>
              )}
              {/* {isSuccess && (
                <Alert status="success" borderRadius="md" flexDirection="column" alignItems="stretch" textAlign="left">
                  <AlertIcon />
                  <AlertTitle>Payment successful</AlertTitle>
                  <AlertDescription>
                    Your subscription has been renewed. Updated expiry details will reflect in your account shortly.
                  </AlertDescription>
                </Alert>
              )} */}
              {isPending && (
                <Alert
                  status="info"
                  borderRadius="md"
                  flexDirection="column"
                  alignItems="stretch"
                  textAlign="left"
                >
                  <AlertIcon />
                  <AlertTitle>Payment pending</AlertTitle>
                  <AlertDescription>
                    {status?.message ||
                      "Your payment is in progress. It may take a few minutes to confirm."}
                  </AlertDescription>
                </Alert>
              )}
              {isFailed && !isPending && !isSuccess && (
                <Alert
                  status="error"
                  borderRadius="md"
                  flexDirection="column"
                  alignItems="stretch"
                  textAlign="left"
                >
                  <AlertIcon />
                  <AlertTitle>Payment not confirmed</AlertTitle>
                  <AlertDescription>
                    {status?.message ||
                      "Payment could not be confirmed. If amount was deducted, please contact support."}
                  </AlertDescription>
                </Alert>
              )}
              {!pending && !status && (
                <Text color="gray.600">
                  Thank you for visiting. If you just completed a payment, we
                  may still be verifying it.
                </Text>
              )}
              {pending && (
                <Text fontSize="sm" color="gray.500">
                  Plan: {pending.plan?.label} — ₹{pending.plan?.amount}
                </Text>
              )}
            </>
          )}

          <Button as={Link} href="/subscription" colorScheme="blue">
            Back to Subscription
          </Button>
        </VStack>
      </Container>
    </Box>
  );
}
