import { db } from "../firebase/config";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";

const usersCollection = collection(db, "users");

export const getUsers = async () => {

  const data = await getDocs(usersCollection);

  return data.docs.map((doc) => ({
    ...doc.data(),
    id: doc.id
  }));

};

export const createUser = async (email, role) => {

  return await addDoc(usersCollection, {
    email,
    role,
    createdAt: new Date()
  });

};

export const deleteUser = async (id) => {

  const userDoc = doc(db, "users", id);

  return await deleteDoc(userDoc);

};

export const updateUserRole = async (id, newRole) => {

  const userDoc = doc(db, "users", id);

  await updateDoc(userDoc, {
    role: newRole
  });

};