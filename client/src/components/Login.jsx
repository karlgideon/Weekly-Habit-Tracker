import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";

export default function Login({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));

  if (token) return children; // signed in, show the app

  return (
    <div className="overlay">
      <div className="modal">
        <h2>Weekly Habit Tracker</h2>
        <GoogleLogin
          onSuccess={res => {
            localStorage.setItem("token", res.credential);
            setToken(res.credential);
          }}
          onError={() => alert("Sign-in failed")}
        />
      </div>
    </div>
  );
}