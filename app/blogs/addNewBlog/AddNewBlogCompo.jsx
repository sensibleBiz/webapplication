"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  Box,
  Button,
  Container,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Select,
  Textarea,
  VStack,
  useToast,
} from "@chakra-ui/react"
import { createBlog } from "./actions"

export default function NewBlogPage() {
  const router = useRouter()
  const toast = useToast()
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setIsLoading(true)
    const formData = new FormData(event.currentTarget)

    try {
      const result = await createBlog(formData)

      if ("error" in result) {
        toast({
          title: "Error",
          description: result.error,
          status: "error",
          duration: 5000,
          isClosable: true,
          position: "top-right",
        })
        return
      }

      toast({
        title: "Success",
        description: result.message,
        status: "success",
        duration: 5000,
        isClosable: true,
        position: "top-right",
      })

      router.push("/blogs")
      router.refresh()
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        status: "error",
        duration: 5000,
        isClosable: true,
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Box minHeight="100vh" bg="gray.50" py={12}>
      <Container maxW="container.md">
        <Box bg="white" borderRadius="lg" p={6} boxShadow="md">
          <Heading as="h1" size="xl" mb={6}>
            Create New Blog Post
          </Heading>

          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <VStack spacing={6} align="stretch">
              <FormControl isRequired>
                <FormLabel htmlFor="title">Title</FormLabel>
                <Input id="title" name="title" placeholder="Enter blog title" />
              </FormControl>

              <FormControl isRequired>
                <FormLabel htmlFor="category">Category</FormLabel>
                <Select id="category" name="category" placeholder="Select a category">
                  <option value="Getting Started">Getting Started</option>
                  <option value="Tutorials">Tutorials</option>
                  <option value="News">News</option>
                  <option value="Tips & Tricks">Tips & Tricks</option>
                </Select>
              </FormControl>

              <FormControl isRequired>
                <FormLabel htmlFor="excerpt">Excerpt</FormLabel>
                <Textarea id="excerpt" name="excerpt" placeholder="Enter a brief excerpt" rows={3} />
              </FormControl>

              <FormControl isRequired>
                <FormLabel htmlFor="content">Content</FormLabel>
                <Textarea
                  id="content"
                  name="content"
                  placeholder="Enter blog content (HTML supported)"
                  rows={10}
                  fontFamily="mono"
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel htmlFor="image">Image File</FormLabel>
                <Input id="image" name="image" type="file" accept="image/*" />
              </FormControl>

              <Box>
                <Button type="submit" colorScheme="blue" isLoading={isLoading} mr={4}>
                  Create Post
                </Button>
                <Button onClick={() => router.back()} isDisabled={isLoading}>
                  Cancel
                </Button>
              </Box>
            </VStack>
          </form>
        </Box>
      </Container>
    </Box>
  )
}
