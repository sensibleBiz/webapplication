import { Box, AspectRatio, VStack, Text, Button, Link } from "@chakra-ui/react";
import { ExternalLinkIcon } from "@chakra-ui/icons";

export default function ImageCard({ item }) {
  return (
    <Box borderWidth={1} borderRadius="lg" overflow="hidden" width="100%">
      <AspectRatio ratio={1}>
        {item.type === "image" ? (
          <img
            src={item.url || "https://placehold.co/600x400"}
            alt={item.title}
            style={{ objectFit: "cover" }}
          />
        ) : item.url.includes("youtube.com") || item.url.includes("youtu.be") ? (
          <iframe
            width="100%"
            height="100%"
            src={item?.url}
            title={item.title}
            frameBorder="0"
            allowFullScreen
          ></iframe>
        ) : (
          <video src={item.url} style={{ objectFit: "cover" }} controls />
        )}
      </AspectRatio>
      <VStack p={4} align="stretch">
        <Text fontWeight="semibold">{item.title}</Text>
        <Text fontSize="sm" color="gray.500">
          Category: {item.category}
        </Text>
        <Button
          as={Link}
          href={item.url}
          isExternal
          leftIcon={<ExternalLinkIcon />}
          colorScheme="blue"
          maxWidth="100%"
        >
          View
        </Button>
      </VStack>
    </Box>
  );
}

