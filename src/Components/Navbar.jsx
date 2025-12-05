import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="border-b p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-red-600">Exclusive</h1>

 <nav className="flex items-center gap-6 text-lg justify-center w-full py-4">

  {/* Links */}
  <div className="flex gap-6">
    <Link to="/">Home</Link>
    <Link to="/shop">Shop</Link>
    <Link to="/about">About</Link>
    <Link to="/contact">Contact</Link>
  </div>

  {/* Search Box */}
  <div className="flex items-center border rounded-lg overflow-hidden ml-6">
    <input
      type="text"
      placeholder="Search..."
      className="px-3 py-2 outline-none"
    />
    <button className="bg-black text-white px-4 py-2">
      Search
    </button>
  </div>

</nav>
    </header>
  );
};

export default Navbar;
