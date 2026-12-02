import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import { lazy, Suspense } from "react";
import PortfolioIntro from "./components/PortfolioIntro";
import { LayoutGroup } from "framer-motion";

const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const Services = lazy(() => import("./pages/Services"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const ProjectCaseStudy = lazy(() => import("./pages/ProjectCaseStudy"));

const queryClient = new QueryClient();

function LegacyContactRedirect() {
  const { search, hash } = useLocation();
  return <Navigate to={`/contact${search}${hash}`} replace />;
}

const App = () => (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <LayoutGroup id="portfolio-intro">
        <PortfolioIntro />
        <Suspense fallback={<div className="min-h-screen bg-background text-foreground grid place-items-center" role="status">Loading page…</div>}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectCaseStudy />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/appointment" element={<LegacyContactRedirect />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
        </LayoutGroup>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
    </ThemeProvider>
);

export default App;
