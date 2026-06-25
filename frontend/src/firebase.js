import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// TODO: Ganti nilai konfigurasi berikut dengan konfigurasi Firebase project Anda.
const firebaseConfig = {
  apiKey: "AIzaSyBybRaEMYXC9dphdFWsq1lZUnFpE41gOx8",
  authDomain: "smart-reptile-iot.firebaseapp.com",
  databaseURL: "https://smart-reptile-iot-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "smart-reptile-iot",
  storageBucket: "smart-reptile-iot.firebasestorage.app",
  messagingSenderId: "379919653280",
  appId: "1:379919653280:web:a10563ea8e7e3faff4acc5"
};
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
