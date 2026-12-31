import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/Layout";
import About from "./pages/About";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import { PrivacyPolicy, Terms } from "./pages/Legal";
import NotFound from "./pages/NotFound";
import Performance from "./pages/Performance";
import Social from "./pages/Social";
import FieldMarketing from "./pages/FieldMarketing";
import Results from "./pages/Results";

function RoutedPages() {
  const location = useLocation();
  const reduced = useReducedMotion();
  return (
    <Layout>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={location.pathname} initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/performance-marketing" element={<Performance />} />
            <Route path="/social-media-marketing" element={<Social />} />
            <Route path="/field-marketing" element={<FieldMarketing />} />
            <Route path="/results" element={<Results />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}

export default function App() {
  return <BrowserRouter basename={import.meta.env.BASE_URL}><RoutedPages /></BrowserRouter>;
}
