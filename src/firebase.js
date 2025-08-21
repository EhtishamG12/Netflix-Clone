import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import {  addDoc, collection, getFirestore } from "firebase/firestore/lite";
import { toast } from "react-toastify";



const firebaseConfig = {
  apiKey: "AIzaSyAx2ikKEemImPvV3CBBP5-X4Ig5xu6E0t8",
  authDomain: "netflix-clone-826fb.firebaseapp.com",
  projectId: "netflix-clone-826fb",
  storageBucket: "netflix-clone-826fb.firebasestorage.app",
  messagingSenderId: "122520061763",
  appId: "1:122520061763:web:fd6c27a1e41d6224da11f6"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async(name, email, password)=>{
  try {
 const res =  await createUserWithEmailAndPassword(auth, email, password);
 const user = res.user;
 await addDoc(collection(db, "user"),{
    uid: user.uid,
    name,
    authProvider : "local",
    email,
 });
  }catch(error) {
   console.log(error);
   toast.error(error.code.split('/')[1].split('-').join(" "));
  }

}


const login = async (email, password )=>{
  try {
   await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(" "));
  }
}

const logout = ()=>{
  signOut(auth);
} 

export {auth, db, login, signup, logout};