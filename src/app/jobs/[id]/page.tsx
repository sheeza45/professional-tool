"use client"; // <-- Add this at the very top

import { jobs } from "../../../data/jobs";
import { useParams } from "next/navigation";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Link from "next/link";

// inside main tag, above job details
<Link href="/">
  <button className="mb-6 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition">
    ← Back to Home
  </button>
</Link>
export default function JobDetail() {
  const { id } = useParams();
  const jobId = Array.isArray(id) ? id[0] : id;
  const job = jobs.find((j) => j.id === parseInt(jobId || "0"));

  if (!job) return <p>Job not found.</p>;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="px-6 py-12 flex flex-col items-center bg-gray-50 flex-1">
        <h1 className="text-4xl font-bold gradient-text mb-4">{job.title}</h1>
        <p className="text-gray-700 mb-2">{job.company}</p>
        <p className="text-gray-500 mb-6">{job.location} • {job.type}</p>
        <p className="text-gray-800 max-w-2xl">{job.description}</p>
      </main>
      <Footer />
    </div>
  );
}
