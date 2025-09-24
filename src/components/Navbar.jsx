import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="
    fixed top-0 z-50 
    flex items-center justify-between p-4 
    bg-blue-600 text-white lg:text-2xl lg:font-bold w-full shadow-md 
    h-14 lg:h-30"
    >
      <div className="pl-2 lg:pl-10">
        <Link className="hover:text-blue-300" to="/">
          Logo
        </Link>
      </div>
      <div className="space-x-4 lg:space-x-8 pr-2 lg:pr-10">
        <Link className="hover:text-blue-300" to="/">
          Home
        </Link>
        <Link className="hover:text-blue-300" to="/favorites">
          Favorites
        </Link>
        <Link className="hover:text-blue-300" to="/about">
          About
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
