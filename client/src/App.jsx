import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Home from "./pages/Home.jsx";
const About = lazy(() => import("./pages/About.jsx"));
import Projects from "./pages/Projects.jsx";
const Education = lazy(() => import("./pages/Education.jsx"));
const Services = lazy(() => import("./pages/Services.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const AuthPage = lazy(() => import("./pages/AuthPage.jsx"));
const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

/**
 * App — routing table for the whole site.
 * BrowserRouter lives in main.jsx. Each <Route> maps a URL to a page.
 * To add a page: create it in pages/, add a <Route> here and a link in Navbar.
 * Direct loads of nested routes work on Vercel because of the rewrite in vercel.json.
 */
export default function App() {
  return (
    <div className="page">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <ScrollToTop />
      <Navbar />
      <div id="main-content" tabIndex={-1} className="page__content">
        <Suspense fallback={<main className="container section" role="status">Loading page…</main>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/education" element={<Education />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signin" element={<AuthPage key="signin" />} />
          <Route path="/signup" element={<AuthPage key="signup" signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </div>
      <Footer />
    </div>
  );
}
