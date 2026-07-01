import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFirebaseAuth } from "../hooks/useFirebaseAuth";

function Login() {
  const [showLoader, setShowLoader] = useState(false);
  const { login, loginWithGoogle, signUp } = useFirebaseAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isSignUp, setIsSignUp] = useState(false);

  const navigate = useNavigate();

  const handleLoginOrSignUp = async (e) => {
    e.preventDefault();
    setShowLoader(true);
    try {
      if (isSignUp) {
        await signUp(email, password);
        console.log("User signed up:", email);
      } else {
        await login(email, password);
        console.log("User logged in:", email);
      }
      setShowLoader(false);
      navigate("/");
    } catch (error) {
      setShowLoader(false);
      setError(
        isSignUp
          ? "Failed to sign up. Please try again."
          : "Failed to log in. Please check your credentials."
      );
    }
  };

  const handleGoogleLogin = async () => {
    setShowLoader(true);
    try {
      await loginWithGoogle();
      setShowLoader(false);
      navigate("/");
    } catch (error) {
      setShowLoader(false);
      setError("Failed to sign in with Google.");
    }
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Loading overlay */}
      {showLoader && (
        <div className="fixed top-0 left-0 w-full h-full z-50 flex justify-center items-center bg-black bg-opacity-70">
          <div className="text-white text-xl">Loading...</div>
        </div>
      )}

      {/* Brand name */}
      <div className="text-5xl font-bold text-white mb-10">Emporium IMS</div>

      {/* Login form card */}
      <div
        className="bg-white/10 backdrop-blur-lg rounded-lg p-8 shadow-lg w-full max-w-md text-center"
        style={{
          background: "rgba(255, 255, 255, 0.1)",
          boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
          backdropFilter: "blur(10px)",
          borderRadius: "12px",
        }}
      >
        <div className="text-lg font-semibold text-gray-400">
          {isSignUp ? "Sign Up" : "Log In"}
        </div>
        <div className="text-3xl font-semibold text-white mt-2 mb-6">
          {isSignUp ? "Create an Account" : "Welcome Back!"}
        </div>

        <form onSubmit={handleLoginOrSignUp} className="space-y-4">
          {error && <p className="text-red-400">{error}</p>}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-md border border-gray-600 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-md border border-gray-600 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md transition duration-300"
          >
            {isSignUp ? "Sign Up" : "Log In"}
          </button>
        </form>

        <button
          onClick={handleGoogleLogin}
          className="w-full bg-white text-gray-800 py-3 mt-4 rounded-md hover:bg-gray-100 transition duration-300 flex items-center justify-center"
        >
          <img
            src="https://developers.google.com/identity/images/g-logo.png"
            alt="Google"
            className="w-5 h-5 mr-2"
          />
          Sign in with Google
        </button>

        <button
          onClick={() => setIsSignUp(!isSignUp)}
          className="mt-4 text-sm text-gray-400 hover:text-white hover:underline"
        >
          {isSignUp
            ? "Already have an account? Log In"
            : "Don't have an account? Sign Up"}
        </button>
      </div>
    </div>
  );
}

export default Login;
