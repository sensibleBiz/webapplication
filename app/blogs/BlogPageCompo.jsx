'use client'

import React from 'react'
import Link from "next/link"
import { collection, getFirestore, onSnapshot } from "firebase/firestore";
import { useEffect,useState  } from 'react'
import firebase_app from '@/firebase/config'
const db = getFirestore(firebase_app);


const BlogPageCompo = () => {
    const [blogList, setBlogList] = useState()

      useEffect(() => {
          const unsubscribe = onSnapshot(collection(db, "BLOGS"), (querySnapshot) => {
            const fetchedData = querySnapshot.docs.map((doc) => ({
              id: doc.id,
              ...doc.data(),
            }));
            setBlogList(fetchedData)
          });
        
          return () => unsubscribe(); // Clean up the subscription
        }, []);
  return (
    <div className="min-h-screen bg-gray-50 py-12">
    <div className="container mx-auto px-4">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Blog Posts</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {blogList && blogList?.map((post) => (
          <Link 
            key={post.id}
            href={`/blogs/${post.id}`}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
                <div className="relative w-full">
            <img
              src={post.image || "https://placehold.co/800x250"}
              alt={post.title}
              className="w-full h-auto object-contain"
            />
          </div>

            {/* <div className="relative h-64">
              <img src={post.image || "https://placehold.co/600x400"} alt={post.title} fill className="object-contain" />
            </div> */}
            <div className="p-6">
              <div className="inline-block px-3 py-1 mb-4 text-sm font-semibold text-gray-700 bg-gray-200 rounded-full">
                {post.category}
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-3">{post.title}</h2>
              <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
              <div className="flex items-center text-sm text-gray-500">
                <span className="font-medium">{post.author}</span>
                <span className="mx-2">•</span>
                <span>{post.date}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </div>
  )
}

export default BlogPageCompo