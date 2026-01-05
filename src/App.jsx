import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CTA from "./components/CTA";
import CaseStudiesDetails from "./components/CaseStudiesDetails";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
      {/* Now ScrollToTop WORKS because Router is in main.jsx */}
      <ScrollToTop />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar showAbout showCert />
              <Home />
            </>
          }
        />

        <Route
          path="/case-studies/:slug"
          element={
            <>
              <Navbar />
              <CaseStudiesDetails />
            </>
          }
        />
      </Routes>

      {/* CTA stays global */}
      <CTA />
    </>
  );
}

export default App;
