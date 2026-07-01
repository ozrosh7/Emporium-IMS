import { Route, Routes, Navigate } from "react-router-dom";
import IndexPage from "@/pages/index";
import Login from "@/pages/login";
import AboutPage from "@/pages/about";
import { useFirebaseAuth } from "./hooks/useFirebaseAuth";


function App() {
  const { user } = useFirebaseAuth(); // Get user from auth hook

  return (
    <Routes>
      <Route path="/" element={user ? <IndexPage /> : <Navigate to="/login" />} />
      <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
  );
}

export default App;
