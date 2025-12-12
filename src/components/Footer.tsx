import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-8 mt-auto font-sans">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm text-gray-500">
          © 2024 Foody Inc. All rights reserved.
        </div>
        <div className="flex gap-6 text-sm font-medium text-gray-600">
          <Link to="#" className="hover:text-primary-100">Privacy Policy</Link>
          <Link to="#" className="hover:text-primary-100">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}