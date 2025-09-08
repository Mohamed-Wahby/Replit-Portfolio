export default function Footer() {
  return (
    <footer className="bg-navy text-white py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-gray-300" data-testid="text-footer-copyright">
            &copy; 2025 Mohamed Wahby, MSc. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-2" data-testid="text-footer-developed">
            Developed by: Mohamed Wahby, MSc.
          </p>
        </div>
      </div>
    </footer>
  );
}
