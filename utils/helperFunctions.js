import { collection, getDocs, getFirestore } from "firebase/firestore";
import firebase_app from '@/firebase/config'
const db = getFirestore(firebase_app);

export function formatToIndianCurrency(amount) {
    // Convert the number to a string for easier manipulation
    let numStr = amount.toString();

    // Find the position of the decimal point (if any)
    let [integerPart, decimalPart] = numStr.split('.');

    // Add the first comma after the hundreds place
    let lastThreeDigits = integerPart.slice(-3);
    let otherDigits = integerPart.slice(0, -3);

    if (otherDigits !== '') {
        // Add commas to the rest of the digits in pairs
        otherDigits = otherDigits.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    }

    // Combine the formatted parts
    let formattedNumber = otherDigits !== '' ? otherDigits + ',' + lastThreeDigits : lastThreeDigits;

    // Add the decimal part back, if it exists
    if (decimalPart) {
        formattedNumber += '.' + decimalPart;
    }

    return formattedNumber;
}

export const getTodayDate=()=>{
    const today = new Date();

// Extract day, month, and year
let day = today.getDate();
let month = today.getMonth() + 1;
let year = today.getFullYear();

// Add leading zero to day and month if needed
day = day < 10 ? '0' + day : day;
month = month < 10 ? '0' + month : month;

// Format the date as dd/mm/yyyy
const formattedDate = `${day}/${month}/${year}`;
    return formattedDate;
}

export const getNextOrderId = async () => {
    try {
      const ordersRef = collection(db, "ORDERS");
      const snapshot = await getDocs(ordersRef);
  
      let maxOrderNumber = 0;
  
      // Check if the collection is empty
      if (snapshot.empty) {
        console.log("No orders found, starting with SEN-001");
        return "SEN-001"; // Return the first order ID
      }
  
      // Loop through all documents to find the max order number
      snapshot.forEach((doc) => {
        const orderId = doc.data().orderId; // Assuming the field name is 'orderId'
        if (orderId && orderId.startsWith("SEN-")) {
          // Extract the numeric part after 'SEN-'
          const orderNumber = parseInt(orderId.split("-")[1], 10);
          if (!isNaN(orderNumber) && orderNumber > maxOrderNumber) {
            maxOrderNumber = orderNumber;
          }
        }
      });
  
      // Increment the max order number and format it as SEN-XXX
      const nextOrderNumber = (maxOrderNumber + 1).toString().padStart(3, "0");
      const nextOrderId = `SEN-${nextOrderNumber}`;
  
      return nextOrderId;
    } catch (error) {
      console.error("Error fetching orders:", error);
      throw error; // Rethrow the error for handling
    }
  };