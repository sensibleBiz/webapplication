"use client";
import Link from "next/link";
import { notFound } from "next/navigation";
import { doc, getDoc, getFirestore } from "firebase/firestore";
import firebase_app from "@/firebase/config";
import { useEffect, useState } from "react";
const db = getFirestore(firebase_app);
export default function BlogPost({ params }) {
  const [blogPost, setBlogPost] = useState({});
  const [loading, setLoading] = useState(false);
  //   alert(params?.id);

  useEffect(() => {
    const fetchBlogById = async () => {
      setLoading(true); // Optional: Set loading state
      try {
        const blogId = params.id; // Replace with the actual product ID
        const blogDocRef = doc(db, "BLOGS", blogId);
        const blogDoc = await getDoc(blogDocRef);

        if (blogDoc.exists()) {
          setBlogPost({ id: blogDoc.id, ...blogDoc.data() });
          console.log({ id: blogDoc.id, ...blogDoc.data() });
        } else {
          console.error("No such Blog found!");
          setProduct(null); // Handle no product found case
        }
      } catch (error) {
        console.error("Error fetching blog:", error);
      } finally {
        setLoading(false); // Set loading to false
      }
    };

    fetchBlogById();
  }, []);
  if (!blogPost) {
    notFound();
  }

  return (
    <article className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link
          href="/blogs"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8"
        >
          ← Back to Blog
        </Link>
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="relative w-full">
            <img
              src={blogPost.image || "https://placehold.co/800x250"}
              alt={blogPost.title}
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="p-8">
            <div className="inline-block px-3 py-1 mb-4 text-sm font-semibold text-gray-700 bg-gray-200 rounded-full">
              {blogPost.category}
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {blogPost.title}
            </h1>
            <div className="flex items-center text-sm text-gray-500 mb-8">
              <span className="font-medium">{blogPost.author}</span>
              <span className="mx-2">•</span>
              <span>{blogPost.date}</span>
            </div>
            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: blogPost.content }}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
