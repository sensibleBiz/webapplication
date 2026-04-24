import { Button, HStack } from "@chakra-ui/react"

export default function CategoryFilter({ categories, selectedCategory, onSelectCategory }) {
  return (
    <HStack spacing={2} wrap="wrap">
      {categories.map((category) => (
        <Button
          key={category}
          variant={selectedCategory === category ? "solid" : "outline"}
          onClick={() => onSelectCategory(category)}
          colorScheme="blue"
        >
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </Button>
      ))}
    </HStack>
  )
}

