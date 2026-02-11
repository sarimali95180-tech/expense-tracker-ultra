import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";

export default function Login() {
  const handleLogin = async e => {
    e.preventDefault();
    const { email, password } = e.target;
    await signInWithEmailAndPassword(auth, email.value, password.value);
  };

  return (
    <form onSubmit={handleLogin} className="max-w-sm mx-auto mt-32">
      <input name="email" placeholder="Email" className="input" />
      <input name="password" type="password" placeholder="Password" className="input" />
      <button className="btn">Login</button>
    </form>
  );
}
