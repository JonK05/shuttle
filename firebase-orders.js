import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  deleteDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAdWE8GyH3xLJPe8pWdz33N8gz0lkYqWA0",
  authDomain: "shuttle-store.firebaseapp.com",
  projectId: "shuttle-store",
  storageBucket: "shuttle-store.firebasestorage.app",
  messagingSenderId: "826276280085",
  appId: "1:826276280085:web:c205bdef42747fc8c79b1c",
  measurementId: "G-XDLS6FKFFE"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

export async function createPendingOrder(orderData) {
  const now = new Date();
  const ref = await addDoc(collection(db, "orders"), {
    ...orderData,
    dateISO: now.toISOString().slice(0, 7),
    paymentStatus: "pending",
    createdAt: serverTimestamp()
  });
  return ref.id;
}

export async function getOrderById(orderId) {
  const snap = await getDoc(doc(db, "orders", orderId));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function listOrdersForManagement(monthFilter = "ALL") {
  const col = collection(db, "orders");
  const q = monthFilter === "ALL"
    ? query(col, orderBy("createdAt", "desc"))
    : query(col, where("dateISO", "==", monthFilter), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function deleteOrderDoc(orderId) {
  await deleteDoc(doc(db, "orders", orderId));
}

export async function addSupplierBill(billData) {
  const now = new Date();
  const ref = await addDoc(collection(db, "supplier_bills"), {
    ...billData,
    dateISO: now.toISOString().slice(0, 7),
    createdAt: serverTimestamp()
  });
  return ref.id;
}

export async function listSupplierBills(monthFilter = "ALL") {
  const col = collection(db, "supplier_bills");
  const q = monthFilter === "ALL"
    ? query(col, orderBy("createdAt", "desc"))
    : query(col, where("dateISO", "==", monthFilter), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export { signInWithEmailAndPassword, signOut, onAuthStateChanged };