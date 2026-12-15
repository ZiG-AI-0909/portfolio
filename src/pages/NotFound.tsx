import { ArrowLeft, ArrowRight } from "lucide-react";
import AnimatedBackground from "@/components/background/AnimatedBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const NotFound = () => (
  <div className="min-h-screen overflow-x-clip">
    <AnimatedBackground />
    <Navbar />
    <main
      id="main"
      className="relative z-10 flex min-h-[calc(100svh-var(--nav-height))] items-center pt-[var(--nav-height)]"
    >
      <div className="container-content py-20 text-center sm:py-28">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-primary">Error 404</p>
        <p
          aria-hidden
          className="text-gradient mx-auto mt-5 font-display text-[7.5rem] font-extrabold leading-none tracking-[-0.06em] sm:text-[11rem]"
        >
          404
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
          This page took a wrong turn.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
          The page you are looking for does not exist, or it has moved. Go back to the home page or explore the featured work.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="/" className="btn-primary group">
            <ArrowLeft size={16} className="transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden />
            Back to home
          </a>
          <a href="/#projects" className="btn-outline group">
            View projects
            <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </div>
      </div>
    </main>
    <div className="relative z-10">
      <Footer />
    </div>
  </div>
);

export default NotFound;
