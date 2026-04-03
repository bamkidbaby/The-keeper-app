export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="text-xs text-gray-600 text-center py-4 mt-8 relative md:absolute bottom-0 w-full">
      <p>&copy; {year} The Keeper App. All rights reserved.</p>
    </footer>
  );
}
