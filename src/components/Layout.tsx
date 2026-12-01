import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Helmet } from "react-helmet-async";
import { site } from "@/data/site";
import "@/styles/shell.css";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet><meta property="og:image" content={`${site.url}/og-ye-thiha.png`} /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta property="og:image:alt" content="Ye Thiha — Full-Stack Developer" /><meta name="twitter:image" content={`${site.url}/og-ye-thiha.png`} /><meta name="twitter:image:alt" content="Ye Thiha — Full-Stack Developer" /></Helmet>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 pt-16">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
