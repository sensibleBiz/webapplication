"use client"

import { useState, useEffect } from "react";
import { VStack, FormControl, FormLabel, Input, Select, Checkbox, Button, Heading, Progress, Link } from "@chakra-ui/react";
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { getFirestore, collection, addDoc, getDocs } from "firebase/firestore";
import firebase_app from "@/firebase/config";

const storage = getStorage(firebase_app);
const db = getFirestore(firebase_app);

export default function AddMediaForm() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [project, setProject] = useState("");
  const [projects, setProjects] = useState([]);
  const [type, setType] = useState("image");
  const [file, setFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isYouTube, setIsYouTube] = useState(false);
  const [youtubeLink, setYouTubeLink] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      const querySnapshot = await getDocs(collection(db, "GALLERY_CATEGORY"));
      setCategories(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    
    const fetchProjects = async () => {
      const querySnapshot = await getDocs(collection(db, "GALLERY_PROJECTS"));
      setProjects(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };

    fetchCategories();
    fetchProjects();
  }, []);

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (type === "video" && isYouTube && !youtubeLink) {
      return alert("Please enter a YouTube link.");
    }
    if (!isYouTube && !file) {
      return alert("Please select a file to upload.");
    }

    setLoading(true);

    let mediaData = {
      title,
      category,
      project,
      type,
      createdAt: new Date(),
    };

    if (isYouTube) {
      mediaData.url = youtubeLink;
      setMediaUrl(youtubeLink);
    } else {
      const storageRef = ref(storage, `website/gallery/${Date.now()}_${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setUploadProgress(progress);
        },
        (error) => {
          console.error("Upload error: ", error);
          setLoading(false);
        },
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          mediaData.url = downloadURL;
          setMediaUrl(downloadURL);
          await addDoc(collection(db, "GALLERY"), mediaData);
          resetForm();
        }
      );
      return;
    }

    await addDoc(collection(db, "GALLERY"), mediaData);
    setMediaUrl(youtubeLink);
    resetForm();
  };

  const resetForm = () => {
    setTitle("");
    setCategory("");
    setProject("");
    setType("image");
    setFile(null);
    setUploadProgress(0);
    setLoading(false);
    setIsYouTube(false);
    setYouTubeLink("");
    alert("Media uploaded successfully!");
  };

  return (
    <form onSubmit={handleSubmit}>  
      <VStack spacing={4} align="center" padding={10}>
        <Heading as="h2" size="lg">Add New Media</Heading>
        <FormControl isRequired>
          <FormLabel>Title</FormLabel>
          <Input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter title" width={"25%"}/>
        </FormControl>
        <FormControl isRequired>
          <FormLabel>Category</FormLabel>
          <Select value={category} onChange={(e) => setCategory(e.target.value)} width={"25%"}>
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>{cat.name}</option>
            ))}
          </Select>
        </FormControl>
        <FormControl isRequired>
          <FormLabel>Project</FormLabel>
          <Select value={project} onChange={(e) => setProject(e.target.value)} width={"25%"}>
            <option value="">Select Project</option>
            {projects.map((proj) => (
              <option key={proj.id} value={proj.name}>{proj.name}</option>
            ))}
          </Select>
        </FormControl>
        <FormControl isRequired>
          <FormLabel>Media Type</FormLabel>
          <Select value={type} onChange={(e) => { setType(e.target.value); setIsYouTube(false); }} width={"25%"}>
            <option value="image">Image</option>
            <option value="video">Video</option>
          </Select>
        </FormControl>
        {type === "video" && (
          <FormControl>
            <Checkbox isChecked={isYouTube} onChange={(e) => setIsYouTube(e.target.checked)} width={"25%"}>
              Is YouTube Video?
            </Checkbox>
          </FormControl>
        )}
        {type === "video" && isYouTube && (
          <FormControl isRequired>
            <FormLabel>YouTube Link</FormLabel>
            <Input type="text" value={youtubeLink} onChange={(e) => setYouTubeLink(e.target.value)} placeholder="Enter YouTube URL" width={"25%"}/>
          </FormControl>
        )}
        {!isYouTube && (
          <FormControl isRequired>
            <FormLabel>Upload File</FormLabel>
            <Input type="file" accept="image/*,video/*" onChange={handleFileChange} width={"25%"}/>
          </FormControl>
        )}
        {uploadProgress > 0 && <Progress hasStripe value={uploadProgress} />}
        <Button type="submit" colorScheme="blue" isLoading={loading} align="start">
          Save
        </Button>
      </VStack>
    </form>
  );
}