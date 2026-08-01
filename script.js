// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, onValue, update } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// إعدادات مشروعك
const firebaseConfig = {
  apiKey: "AIzaSyDPk52y9R0NTMwDDvccvDhXgsxfITm21OM",
  authDomain: "shifaa-yousef.firebaseapp.com",
  databaseURL: "https://shifaa-yousef-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "shifaa-yousef",
  storageBucket: "shifaa-yousef.firebasestorage.app",
  messagingSenderId: "142660761694",
  appId: "1:142660761694:web:8ee4e2fab4dcb971875ccf"
};

// تشغيل Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const counterRef = ref(db, "counter");

// عرض الرقم
onValue(counterRef, (snapshot) => {
  const count = snapshot.val() || 0;
  document.querySelector(".counter").innerHTML = `✨ ${count} / 100`;
});

// عند الضغط على الزر
document.querySelector("button").addEventListener("click", () => {
  onValue(counterRef, (snapshot) => {
    const count = snapshot.val() || 0;
    update(ref(db), {
      counter: count + 1
    });
  }, { onlyOnce: true });
});