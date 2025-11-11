import { initializeApp } from "firebase/app";
import { 
    createUserWithEmailAndPassword, 
    getAuth, 
    signInWithEmailAndPassword, 
    signOut,
    onAuthStateChanged
} from "firebase/auth";
import { 
    addDoc, 
    collection, 
    getFirestore,
    doc,
    setDoc,
    getDoc,
    onSnapshot
} from "firebase/firestore";
import { toast } from "react-toastify";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAqfsynJ6wvvgVYyMqynb4JJYWFuNj8xTA",
  authDomain: "netflix-b5a78.firebaseapp.com",
  projectId: "netflix-b5a78",
  storageBucket: "netflix-b5a78.firebasestorage.app",
  messagingSenderId: "291087393627",
  appId: "1:291087393627:web:fd3a110e0e154ce8be707e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password)=>{
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, "user"), {
            uid:user.uid,
            name,
            authProvider:"local",
            email,
        })
    } catch (error) {
        console.log(error);
        toast.error(error.code.split("/")[1].split('-').join(' '));
    }
}

const login = async(email,password)=>{
    try {
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        console.log(error);
        toast.error(error.code.split("/")[1].split('-').join(' '));
    }
}

const logout = ()=>{
    signOut(auth);
}

// Export all necessary functions
export {
    auth, 
    db, 
    login, 
    signup, 
    logout
};