const SignupNavbar = () => {
  return (
    <nav className="bg-transparent px-4 py-3 flex justify-end">
      <div className="hidden md:flex items-center space-x-6 text-sm text-gray-600">
        <a href="#" className="hover:text-gray-900">
          Privacy Policy
        </a>
        <a href="#" className="hover:text-gray-900">
          Terms & Conditions
        </a>
        <a href="#" className="hover:text-gray-900">
          Support
        </a>
        <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50">
          CONTACT
        </button>
      </div>
    </nav>
  );
};

export default SignupNavbar;
