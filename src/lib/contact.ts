// src/lib/contact.ts
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";
import { ContactMessage } from "@/types";

export async function sendContactMessage(data: Omit<ContactMessage, "createdAt">): Promise<void> {
  await addDoc(collection(db, "messages"), {
    ...data,
    createdAt: serverTimestamp(),
  });
}
