import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Websites from "@/components/Websites";
import CodeProjects from "@/components/CodeProjects";
import Interests from "@/components/Interests";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
import NoiseFilter from "@/components/NoiseFilter";

function Crosshair({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute h-2.5 w-2.5 ${className}`}
    >
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-border-strong" />
      <span className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2 bg-border-strong" />
    </span>
  );
}

export default function Home() {
  return (
    <>
      {/* Blueprint dot field — fixed, behind everything */}
      <div
        aria-hidden
        className="blueprint-dots fixed inset-0 -z-20 pointer-events-none"
      />

      {/* Horizontal rule under the dynamic-island header */}
      <div className="hidden md:block fixed left-0 right-0 w-full border-t border-border pointer-events-none top-[4.5rem] -z-10" />

      {/* Vertical column rails — dashed inner pair */}
      <div
        className="hidden md:block fixed top-0 bottom-0 border-l border-dashed border-border pointer-events-none -z-10"
        style={{ left: "calc(50vw - 384px)" }}
      />
      <div
        className="hidden md:block fixed top-0 bottom-0 border-r border-dashed border-border pointer-events-none -z-10"
        style={{ right: "calc(50vw - 384px)" }}
      />

      {/* Solid outer rails */}
      <div
        className="hidden lg:block fixed top-0 bottom-0 border-l border-border pointer-events-none -z-10"
        style={{ left: "calc(50vw - 384px - 8vh)" }}
      />
      <div
        className="hidden lg:block fixed top-0 bottom-0 border-r border-border pointer-events-none -z-10"
        style={{ right: "calc(50vw - 384px - 8vh)" }}
      />

      <Header />

      <div className="page relative grid min-h-full flex-1 grid-cols-1 gap-5 p-4 selection:bg-primary-background selection:text-primary-foreground lg:gap-10 lg:p-10 content max-w-3xl w-full min-h-screen mx-auto">
        {/* bottom hairline */}
        <div className="hidden md:block absolute left-1/2 w-[200vw] -translate-x-1/2 border-b border-border pointer-events-none bottom-0 z-0" />

        {/* Blueprint corner crosshairs at the content frame */}
        <Crosshair className="hidden md:block -top-1.5 -left-1.5" />
        <Crosshair className="hidden md:block -top-1.5 -right-1.5" />
        <Crosshair className="hidden md:block -bottom-1.5 -left-1.5" />
        <Crosshair className="hidden md:block -bottom-1.5 -right-1.5" />

        <div className="relative z-10 flex flex-col">
          <main className="mx-auto flex max-w-2xl flex-col gap-14 px-3 pt-20 pb-20 selection:bg-primary-background selection:text-primary-foreground md:px-5 md:pt-24 md:gap-16">
            <Hero />
            <Websites />
            <Experience />
            <Services />
            <CodeProjects />
            <Interests />
          </main>
          <Footer />
          <NoiseFilter />
        </div>
      </div>
    </>
  );
}
