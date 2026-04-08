import { BrowserRouter, Routes, Route } from "react-router-dom";

// routes
import DashboardLayout from "./layouts/DashboardLayout.jsx";
import Dashboard from "../src/pages/Dashboard.jsx";
import Editor from "./pages/Editor.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";

// protected routes
import ProtectedRoutes from "./routes/ProtectedRoute.jsx";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* dashboard */}
          <Route path="/dashboard" element={<DashboardLayout />}>
          {/* dahboard */}
          <Route index element={<Dashboard />} />
            {/* editor */}
            <Route path="editor" element={<Editor />}></Route>
          </Route>

          {/* landing page */}
          <Route path="/" element={<LandingPage />}></Route>

          {/* login and signup */}
          <Route path="/login" element={<Login />}></Route>
          <Route path="/signup" element={<Signup />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
