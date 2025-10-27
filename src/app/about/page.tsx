import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="px-6 py-12 flex flex-col items-center bg-gray-50 flex-1">
        <h1 className="text-5xl font-bold gradient-text mb-6">About JobBoard</h1>
        <p className="text-lg text-gray-700 max-w-3xl mb-4">
          JobBoard is a modern job listing platform designed for professionals to easily explore and find their next career opportunity.
        </p>
        <p className="text-lg text-gray-700 max-w-3xl">
          Our mission is to provide a clean, interactive, and efficient tool that connects job seekers with companies around the world. We focus on simplicity, usability, and a polished user experience.
        </p>
      </main>
      <Footer />
    </div>
  );
}
