import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useEffect, useState, lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AnalyticsConsent from "./components/AnalyticsConsent";
import Breadcrumbs from "./components/Breadcrumbs";
import Home from "./pages/Home";
import "./styles/premium-system.css";
import "./styles/premium-pages.css";

const Outreach = lazy(() => import("./pages/Outreach"));
const Privacy = lazy(() => import("./pages/Privacy"));
const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogArticle = lazy(() => import("./pages/BlogArticle"));
const Team = lazy(() => import("./pages/Team"));
const Partner = lazy(() => import("./pages/Partner"));
const NotFound = lazy(() => import("./pages/NotFound"));

function ReadingTools() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 640);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <button className="return-top" hidden={!visible} aria-label="Back to top"
    onClick={() => { window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); document.querySelector<HTMLElement>(".brand")?.focus({preventScroll:true}); }}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 12 12 4 20 12M12 4V21"/></svg>
  </button>;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (hash) {
      const scrollToSection = () => {
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "instant"
              : "smooth",
            block: "start",
          });
      };
      const animationId = requestAnimationFrame(scrollToSection);
      const timeoutId = setTimeout(scrollToSection, 150);

      return () => {
        cancelAnimationFrame(animationId);
        clearTimeout(timeoutId);
      };
    }

    window.scrollTo(0, 0);

    // Fallback for asynchronous browser scroll restoration behavior
    const timeoutId = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [pathname, hash]);

  return null;
}

export function AppContent() {
  const { pathname } = useLocation();
  return (
    <div className={`premium-site page-${pathname.split("/")[1] || "home"}`}>
      <ScrollToTop />
      <AnalyticsConsent />
      {/* Skip-to-content link for keyboard accessibility (WCAG AA 2.4.1 compliance) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:bg-white focus:text-primary focus:px-6 focus:py-3.5 focus:rounded-xl focus:shadow-2xl focus:font-bold focus:z-[9999] border border-gray-100 focus:outline-none focus:ring-2 focus:ring-[#D4A84F]"
      >
        Skip to main content
      </a>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <Breadcrumbs />
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-grow outline-none"
        >
          <Suspense
            fallback={
              <div className="h-screen w-full flex items-center justify-center">
                Loading...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route
                path="/projects/guruku-gbayi-outreach"
                element={<Outreach />}
              />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogArticle />} />
              <Route path="/team" element={<Team />} />
              <Route path="/partner" element={<Partner />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <ReadingTools />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
