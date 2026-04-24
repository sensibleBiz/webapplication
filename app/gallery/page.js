"use client";
import { collection, getFirestore, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import firebase_app from "@/firebase/config";

import {
  Box,
  Heading,
  SimpleGrid,
  VStack,
  Stack,
  List,
  ListItem,
  Button,
  InputGroup,
  InputLeftElement,
  Input,
} from "@chakra-ui/react";
import CategoryFilter from "./CategoryFilter";
import ImageCard from "./ImageCard";
import AddMediaForm from "./addNew/page";
import { SearchIcon } from "lucide-react";
import { Search2Icon } from "@chakra-ui/icons";

const db = getFirestore(firebase_app);

export default function GalleryPage() {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [media, setMedia] = useState([]);
  const [filteredMedia, setFilteredMedia] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch projects
  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "GALLERY_PROJECTS"),
      (querySnapshot) => {
        const fetchedProjects = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProjects(fetchedProjects);
        if (fetchedProjects.length > 0) {
          setSelectedProject(fetchedProjects[0].name); // Auto-select first project
        }
      }
    );

    return () => unsubscribe();
  }, []);

  // Fetch media based on selected project
  useEffect(() => {
    if (!selectedProject) return;

    const unsubscribe = onSnapshot(
      collection(db, "GALLERY"),
      (querySnapshot) => {
        const fetchedMedia = querySnapshot.docs
          .map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }))
          .filter((item) => item.project === selectedProject);

        setMedia(fetchedMedia);
      }
    );

    return () => unsubscribe();
  }, [selectedProject]);

  useEffect(() => {
    let filtered = media;

    if (selectedCategory !== "all") {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    if (searchTerm.trim() !== "") {
      filtered = filtered.filter((item) =>
        item.title?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredMedia(filtered);
  }, [selectedCategory, searchTerm, media]);
  // Filter media by category

  useEffect(() => {
    if (selectedCategory === "all") {
      setFilteredMedia(media);
    } else {
      setFilteredMedia(
        media.filter((item) => item.category === selectedCategory)
      );
    }
  }, [selectedCategory, media]);

  const handleAddMedia = (newMedia) => {
    setMedia((prevMedia) => [...prevMedia, newMedia]);
  };

  const categories = ["all", ...new Set(media.map((item) => item.category))];

  return (
    <Box>
      <Stack direction={["column", "row"]} spacing={0} align="stretch">
        {/* Left Sidebar for Projects */}
        <Box width={["100%", "250px"]} borderRight="1px solid #ccc" padding={4}>
          <Heading as="h2" size="lg" mb={4}>
            Projects
          </Heading>
          <List spacing={3}>
            {projects.map((project) => (
              <ListItem key={project.id}>
                <Button
                  variant={
                    selectedProject === project.name ? "solid" : "outline"
                  }
                  colorScheme="blue"
                  width="100%"
                  onClick={() => setSelectedProject(project.name)}
                >
                  {project.name}
                </Button>
              </ListItem>
            ))}
          </List>
        </Box>

        {/* Right Side Content */}
        <VStack spacing={8} align="stretch" flex="1" margin={25}>
          <Heading as="h1" size="2xl">
            Media Gallery
          </Heading>
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
          <InputGroup>
            <InputLeftElement pointerEvents="none">
              <Search2Icon color="gray.300" />
            </InputLeftElement>
            <Input
              maxWidth={350}
              placeholder="Search media..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
          {/* <SimpleGrid columns={[1, 2, 3, 4]} gap="20px"> */}
          <div className="px-4 md:px-8 lg:px-8 py-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {filteredMedia.map((item) => (
                <ImageCard key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* </SimpleGrid> */}
          {/* <AddMediaForm onAddMedia={handleAddMedia} /> */}
        </VStack>
      </Stack>
    </Box>
  );
}
