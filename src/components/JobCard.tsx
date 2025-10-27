import Link from "next/link";

interface JobCardProps {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
}

export default function JobCard({ id, title, company, location, type }: JobCardProps) {
  return (
    <Link href={`/jobs/${id}`}>
      <div className="p-6 border rounded-lg shadow hover:shadow-lg transition cursor-pointer bg-white">
        <h3 className="text-xl font-bold gradient-text mb-2">{title}</h3>
        <p className="text-gray-600">{company}</p>
        <p className="text-gray-500">{location} • {type}</p>
      </div>
    </Link>
  );
}
