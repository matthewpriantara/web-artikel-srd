export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-white border-t border-gray-100 py-8 text-center select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500">
          &copy; {currentYear} <span className="font-bold bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">ArtikelInspirasi</span>. All rights reserved.
        </p>
        <div className="flex items-center space-x-6 text-sm text-gray-400">
          <span className="hover:text-orange-500 cursor-pointer transition-colors duration-300">Tentang</span>
          <span className="hover:text-orange-500 cursor-pointer transition-colors duration-300">Kontak</span>
          <span className="hover:text-orange-500 cursor-pointer transition-colors duration-300">Kebijakan Privasi</span>
        </div>
      </div>
    </footer>
  );
}
