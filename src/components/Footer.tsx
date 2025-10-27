export default function Footer() {
  return (
    <footer className="bg-white shadow-inner py-6 px-6 mt-auto">
      <p className="text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} JobBoard. All rights reserved.
      </p>
    </footer>
  );
}
