import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import Home from "./pages/Home";
const About = lazy(() => import("./pages/about"));
const Contact = lazy(() => import("./pages/contact"));
const Opportunities = lazy(() => import("./pages/opportunities"));
const Privacy = lazy(() => import("./pages/privacy"));
const Services = lazy(() => import("./pages/services"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const Terms = lazy(() => import("./pages/terms"));
const GalleryPage = lazy(() => import("./pages/gallery"));
const PortfolioPage = lazy(() => import("./pages/portfolio"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));

import { Navbar } from "@/components/layout/Navbar";
import { Toaster } from "@/components/ui/sonner";

import { ScrollToTop } from "@/components/shared/ScrollToTop";
import { FloatingContact } from "@/components/shared/FloatingContact";
import { FloatingAppDownload } from "@/components/shared/FloatingAppDownload";
import { TiltEffect } from "@/components/three/TiltEffect";
import { SmoothScroll } from "@/components/shared/SmoothScroll";
import { PageTransition } from "@/components/shared/PageTransition";
import { ScrollProgress } from "@/components/shared/ScrollProgress";

export default function App() {
  const location = useLocation();
  const pathname = location.pathname;

  const isAdmin = pathname.startsWith("/admin");

  const seo = {
    "/": {
      title: "Sherize Solutions Pvt. Ltd. | Digital Solutions & Careers",
      description:
        "Sherize Solutions Pvt. Ltd. provides digital solutions, web development services, business support, and career opportunities."
    },

    "/about": {
      title: "About Sherize Solutions | Our Company",
      description:
        "Learn about Sherize Solutions Pvt. Ltd., our mission, services, and remote workforce."
    },

    "/services": {
      title: "Services | Sherize Solutions Pvt. Ltd.",
      description:
        "Explore digital strategy, design, web development, and business support services from Sherize Solutions."
    },

    "/portfolio": {
      title: "Portfolio | Sherize Solutions Pvt. Ltd.",
      description:
        "Browse the Sherize Solutions portfolio of digital services and creative work."
    },

    "/opportunities": {
      title: "Career Opportunities | Sherize Solutions",
      description:
        "Explore career and work-from-home opportunities with Sherize Solutions."
    },

    "/gallery": {
      title: "Gallery | Sherize Solutions Pvt. Ltd.",
      description:
        "Explore the Sherize Solutions gallery and discover our work, team, and activities."
    },

    "/contact": {
      title: "Contact Sherize Solutions | Get in Touch",
      description:
        "Contact Sherize Solutions Pvt. Ltd. for services, business enquiries, partnerships, and career opportunities."
    },

    "/privacy": {
      title: "Privacy Policy | Sherize Solutions",
      description:
        "Read the Privacy Policy of Sherize Solutions Pvt. Ltd."
    },

    "/terms": {
      title: "Terms of Service | Sherize Solutions",
      description:
        "Read the Terms of Service for Sherize Solutions Pvt. Ltd."
    }
  };

  const currentSeo = seo[pathname] || {
    title: "Sherize Solutions Pvt. Ltd.",
    description:
      "Sherize Solutions Pvt. Ltd. provides digital solutions, business services, and career opportunities."
  };

  const canonicalUrl = `https://sherize.in${pathname === "/" ? "" : pathname
    }`;

  return (
    <>
      {!isAdmin && (
        <Helmet>
          <title>{currentSeo.title}</title>

          <meta
            name="description"
            content={currentSeo.description}
          />

          <meta
            name="robots"
            content="index, follow"
          />

          <link
            rel="canonical"
            href={canonicalUrl}
          />

          {/* Open Graph */}
          <meta
            property="og:title"
            content={currentSeo.title}
          />

          <meta
            property="og:description"
            content={currentSeo.description}
          />

          <meta
            property="og:url"
            content={canonicalUrl}
          />

          <meta
            property="og:type"
            content="website"
          />

          <meta
            property="og:site_name"
            content="Sherize Solutions Pvt. Ltd."
          />

          {/* Twitter / X */}
          <meta
            name="twitter:card"
            content="summary"
          />

          <meta
            name="twitter:title"
            content={currentSeo.title}
          />

          <meta
            name="twitter:description"
            content={currentSeo.description}
          />
        </Helmet>
      )}

      <SmoothScroll disabled={isAdmin} />
      {!isAdmin && <ScrollToTop />}
      {!isAdmin && <TiltEffect />}
      {!isAdmin && <ScrollProgress />}
      {!isAdmin && <PageTransition />}

      {!isAdmin && <Navbar />}

      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-[#0D1B28]">
            <div className="h-8 w-8 rounded-full border-2 border-[#D6A35B] border-t-transparent animate-spin" />
          </div>
        }
      >
        <Routes>
        {/* Admin */}
        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        {/* Main Pages */}
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/services"
          element={<Services />}
        />

        <Route
          path="/services/:slug"
          element={<ServiceDetail />}
        />

        <Route
          path="/portfolio"
          element={<PortfolioPage />}
        />

        <Route
          path="/opportunities"
          element={<Opportunities />}
        />

        <Route
          path="/gallery"
          element={<GalleryPage />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* Legal */}
        <Route
          path="/privacy"
          element={<Privacy />}
        />

        <Route
          path="/terms"
          element={<Terms />}
        />
      </Routes>
      </Suspense>

      <Toaster />

      <FloatingContact />
      <FloatingAppDownload />
    </>
  );
}