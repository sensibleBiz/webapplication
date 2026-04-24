// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyA0W3xCvuDw4Rm4qowRxctwEanRNuPfQfs",
    authDomain: "uvpixcel.firebaseapp.com",
    projectId: "uvpixcel",
    storageBucket: "uvpixcel.appspot.com",
    messagingSenderId: "476732253727",
    appId: "1:476732253727:web:3fab87c6dd8f51f939d72a",
    measurementId: "G-7HJBKPFDQC"
};

// Initialize Firebase
let firebase_app = initializeApp(firebaseConfig);

export default firebase_app;