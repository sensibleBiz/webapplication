// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDFp96VcVzE6-vKUabjbu7XI3YddD6L2O4",
  authDomain: "sensiblebizpro.firebaseapp.com",
  projectId: "sensiblebizpro",
  storageBucket: "sensiblebizpro.appspot.com",
  messagingSenderId: "401022448274",
  appId: "1:401022448274:web:0c545c7e43500d24762c4b",
  measurementId: "G-KWLHQHMD2G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

//for data fetching
const db = getFirestore(app); 
export { db };