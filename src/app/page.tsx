import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import JobCard from "../components/JobCard";
import { jobs } from "../data/jobs";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex flex-col items-center px-6 py-12 bg-gray-50 flex-1">
        <h1 className="text-5xl font-bold gradient-text mb-6">Find Your Next Job</h1>
        <p className="text-lg text-gray-700 mb-8">Browse top jobs from companies around the world.</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
          {jobs.map((job) => (
            <JobCard key={job.id} {...job} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
