
export default function Footer() {
  return (
    <footer className="mt-16 bg-gray-900 px-5 py-8 text-center text-white">
      <h2 className="text-xl font-bold">EventHub</h2>
      <p className="mt-2 text-sm text-gray-400">
        Discover, Create and Join Events.
      </p>
      <p className="mt-4 text-xs text-gray-500">
        © {new Date().getFullYear()} EventHub. All rights reserved.
      </p>
    </footer>
  );
}
