import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata({
  path: "/blogs",
  title: "Blogs",
  description:
    "Technical blogs by Arpit Kumar Singh on system design and GenAI. Coming soon.",
});

export default function BlogsPage() {
  return (
    <main
      className="min-h-screen selection:bg-cyan-500/30 flex flex-col"
      
    >
      <Navbar />
      <div className="flex-1 w-full flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-3">Blogs</h1>
          <p className="text-white/70">I&apos;m writing up some system design and GenAI breakdowns. Check back soon.</p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
