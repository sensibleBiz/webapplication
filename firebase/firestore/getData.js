import firebase_app from "../config";
import { getFirestore,collection, getDocs } from "firebase/firestore";

const db = getFirestore(firebase_app);
export default async function getDocument(collectionName, id) {
  let result = null;
  let error = null;

  try {
    const querySnapshot = await getDocs(collection(db, collectionName));
    const fetchedData = querySnapshot.docs.map((doc) => ({
      id: doc.id, // Document ID
      ...doc.data(), // Document Data
    }));
    result = fetchedData;
  } catch (e) {
    error = e;
  }
  return { result, error };

}

// import { collection, onSnapshot } from "firebase/firestore";

// useEffect(() => {
//   const unsubscribe = onSnapshot(collection(db, "YOUR_COLLECTION_NAME"), (querySnapshot) => {
//     const fetchedData = querySnapshot.docs.map((doc) => ({
//       id: doc.id,
//       ...doc.data(),
//     }));
//     setData(fetchedData);
//     setLoading(false);
//   });

//   return () => unsubscribe(); // Clean up the subscription
// }, []);
