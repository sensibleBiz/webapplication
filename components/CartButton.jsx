import React from "react";
import { FiShoppingCart } from "react-icons/fi";
import { Badge, Box  } from "@chakra-ui/react";
const CartButton = ({count=0}) => {
  return (
    <Box position="relative" display="inline-block">
      <FiShoppingCart size="30px" />
      {count > 0 && (
        <Badge
          position="absolute"
          top="-5px"
          right="-5px"
          bg="red.500"
          color="white"
          borderRadius="full"
          px="2"
          fontSize="0.8em"
        >
          {count}
        </Badge>
      )}
    </Box>
  );
};

export default CartButton;
