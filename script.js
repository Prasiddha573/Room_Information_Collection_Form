// Import Firebase SDK functions
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyABOzUvCb4eutOhA7QlS_Y93zmST997v1k",
  authDomain: "roomrentalform.firebaseapp.com",
  projectId: "roomrentalform",
  storageBucket: "roomrentalform.firebasestorage.app",
  messagingSenderId: "724812151232",
  appId: "1:724812151232:web:422fd35c9bdffaa06c3025",
  measurementId: "G-TS1PVVEN3Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Form submission
function submitForm(event) {
    event.preventDefault();
    const form = event.target;

    // Generate SessionId
    const sessionId = "session_" + Date.now();

    // Collect form values
    const data = {
        fullName: form.fullName.value,
        gmail: form.gmail.value,
        distance: form.distance.value,
        bandwidth: form.bandwidth.value,
        water: form.water.value || "",
        windows: form.windows.value,
        sunlight: form.sunlight.value || "",
        roomSize: form.roomSize.value,
        bathroom: form.bathroom.value || "",
        price: form.price.value,
        SessionId: sessionId,
        createdAt: serverTimestamp(),
        id: sessionId
    };

    // Save to Firestore
    addDoc(collection(db, "student_renters"), data)
        .then(() => {
            window.location.href = "thankyou.html"; // navigate after success
        })
        .catch((error) => {
            alert("Error saving data: " + error.message);
        });
}

// Attach submit event
document.querySelector("form").addEventListener("submit", submitForm);


