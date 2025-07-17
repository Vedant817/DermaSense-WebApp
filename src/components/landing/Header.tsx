
import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-gray-800">
          <Link href="/">DermaSense</Link>
        </div>
        <nav className="space-x-4">
          <Link href="/login" className="text-gray-600 hover:text-gray-800">Login</Link>
          <Link href="/register" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Get Started</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
