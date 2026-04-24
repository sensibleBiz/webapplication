import firebase_app from "@/firebase/config";
import {
  addDoc,
  collection,
  doc,
  getFirestore,
  updateDoc,
} from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

const db = getFirestore(firebase_app);
const storage = getStorage(firebase_app);

export async function createBlog(formData) {
  try {
    // Validate the form data
    const title = formData.get("title");
    const excerpt = formData.get("excerpt");
    const category = formData.get("category");
    const content = formData.get("content");
    const imageFile = formData.get("image");

    if (!title || !excerpt || !category || !content || !imageFile) {
      return {
        error: "All fields are required",
      };
    }

    // Upload the image to Firebase Storage
    const imageRef = ref(storage, `blogs/${Date.now()}_${imageFile.name}`);
    const snapshot = await uploadBytes(imageRef, imageFile);
    const imageUrl = await getDownloadURL(snapshot.ref);

    // Create the blog object
    const newBlog = {
      title,
      excerpt,
      category,
      content,
      image: imageUrl,
      author: "Admin User",
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    };

    const blogRef = collection(db, "BLOGS");

    // Add the new document
    const docRef = await addDoc(blogRef, newBlog);

    // Update the document to include the Firebase-generated ID
    const docId = docRef.id;
    await updateDoc(doc(db, "BLOGS", docId), {
      id: docId,
    });

    return {
      success: true,
      message: "Blog post created successfully!",
    };
  } catch (error) {
    console.error("Error creating blog post:", error);
    return {
      error: "Failed to create blog post",
    };
  }
}










