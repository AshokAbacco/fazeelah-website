import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Layout from "./components/layout/Layout.jsx";
import Home from "./pages/Home.jsx";

const About = lazy(() => import("./pages/About.jsx"));
const Vision = lazy(() => import("./pages/Vision.jsx"));
const Mission = lazy(() => import("./pages/Mission.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const GalleryPage = lazy(() => import("./pages/Gallerypage.jsx"));
const Privacy = lazy(() => import("./pages/Privacy.jsx"));
const TestimonialsPage = lazy(() => import("./pages/Testimonials.jsx"));
const Admissions = lazy(() => import("./pages/Admissions.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

function PageFallback() {
  return (
    <div
      className="flex min-h-[70vh] items-center justify-center bg-ivory"
      role="status"
      aria-live="polite"
    >
      <span className="h-10 w-10 animate-spin rounded-full border-2 border-forest/20 border-t-forest" />
      <span className="sr-only">Loading page…</span>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="home" element={<Navigate to="/" replace />} />
          <Route
            path="about"
            element={
              <Suspense fallback={<PageFallback />}>
                <About />
              </Suspense>
            }
          />
          <Route
            path="vision"
            element={
              <Suspense fallback={<PageFallback />}>
                <Vision />
              </Suspense>
            }
          />
          <Route
            path="mission"
            element={
              <Suspense fallback={<PageFallback />}>
                <Mission />
              </Suspense>
            }
          />
          <Route
            path="gallery"
            element={
              <Suspense fallback={<PageFallback />}>
                <GalleryPage />
              </Suspense>
            }
          />
          <Route
            path="testimonials"
            element={
              <Suspense fallback={<PageFallback />}>
                <TestimonialsPage />
              </Suspense>
            }
          />
          <Route
            path="admissions"
            element={
              <Suspense fallback={<PageFallback />}>
                <Admissions />
              </Suspense>
            }
          />
          <Route path="apply" element={<Navigate to="/admissions" replace />} />
          <Route
            path="contact"
            element={
              <Suspense fallback={<PageFallback />}>
                <Contact />
              </Suspense>
            }
          />
          <Route
            path="privacy"
            element={
              <Suspense fallback={<PageFallback />}>
                <Privacy />
              </Suspense>
            }
          />
          <Route
            path="privacy-policy"
            element={<Navigate to="/privacy" replace />}
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<PageFallback />}>
                <NotFound />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </MotionConfig>
  );
}
