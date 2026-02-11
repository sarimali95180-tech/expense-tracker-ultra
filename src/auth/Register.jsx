import { useState } from "react"; // React state
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth"; // Firebase Auth
import { app } from "../firebase/firebase"; // Your Firebase app

const auth = getAuth(app);

const registerUser = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    console.log("User created:", userCredential.user);
    alert("User registered successfully!");
  } catch (error) {
    console.error("Error creating user:", error.message);
    alert(error.message);
  }
};


export default function Register() {
  const handleRegister = async e => {
    e.preventDefault();
    const { email, password } = e.target;
    await createUserWithEmailAndPassword(auth, email.value, password.value);
  };

  return (
    <form onSubmit={handleRegister} className="max-w-sm mx-auto mt-32">
      <input name="email" placeholder="Email" className="input" />
      <input name="password" type="password" placeholder="Password" className="input" />
      <button className="btn">Register</button>
    </form>
  );
}
