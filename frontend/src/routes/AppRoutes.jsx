
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home.jsx";
import About from "../pages/About.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import Courses from "../pages/Courses.jsx";
import Quizzes from "../pages/Quizzes.jsx";
import AITutor from "../pages/aitutor.jsx";
import NotFound from "../pages/NotFound.jsx";
import CourseDetail from "../pages/CourseDetail.jsx";
import BasketChallenge from "../pages/BasketChallenge.jsx";
import Certificates from "../pages/Certificates.jsx";

import { AuthProvider, useAuth } from "../context/AuthContext.jsx";
import ProtectedRoute from "../components/ProjectedRoute.jsx";

function LearningRouteRedirect() {
  const { user } = useAuth();
  return <Navigate to={user?.role?.toLowerCase() === "student" ? "/courses" : "/dashboard"} replace />;
}

function AppRoutes() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Keep old /learn links working, but send students to their enrolled courses. */}
          <Route
            path="/learn"
            element={
              <ProtectedRoute>
                <LearningRouteRedirect />
              </ProtectedRoute>
            }
          />

          <Route
            path="/courses"
            element={
              <ProtectedRoute>
                <Courses />
              </ProtectedRoute>
            }
          />

<Route
  path="/courses/:courseId"
  element={
    <ProtectedRoute>
      <CourseDetail />
    </ProtectedRoute>
  }
/>

<Route
  path="/courses/:courseId/lessons/:lessonId"
  element={
    <ProtectedRoute>
      <CourseDetail />
    </ProtectedRoute>
  }
/>
          <Route
            path="/courses/:courseId/lessons/:lessonId/basket"
            element={
              <ProtectedRoute>
                <BasketChallenge />
              </ProtectedRoute>
            }
          />

          <Route
            path="/certificates"
            element={
              <ProtectedRoute>
                <Certificates />
              </ProtectedRoute>
            }
          />

          <Route
            path="/quizzes"
            element={
              <ProtectedRoute>
                <Quizzes />
              </ProtectedRoute>
            }
          />

          <Route
            path="/aitutor"
            element={
              <ProtectedRoute>
                <AITutor />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default AppRoutes;
