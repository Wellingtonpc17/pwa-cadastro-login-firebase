import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDo8lk8SoNMpfE15pJTC65nDU5BkdN4NdM",
    authDomain: "tasktodayapp-a8e88.firebaseapp.com",
    projectId: "tasktodayapp-a8e88",
    storageBucket: "tasktodayapp-a8e88.appspot.com",
    messagingSenderId: "886609075791",
    appId: "1:886609075791:web:c1f365f753777d6e90543a",
    measurementId: "G-MJ5E154056"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
