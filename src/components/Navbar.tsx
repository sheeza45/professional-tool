import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
      <Link href="/">
        <h1 className="text-2xl font-bold gradient-text cursor-pointer">JobBoard</h1>
      </Link>
      <div className="space-x-6">
        <Link href="/" className="text-gray-700 hover:text-purple-600 transition">Home</Link> {/* Home link added */}
        <Link href="/about" className="text-gray-700 hover:text-purple-600 transition">About</Link>
        <Link href="/contact" className="text-gray-700 hover:text-purple-600 transition">Contact</Link>
      </div>
    </nav>
  );
}
