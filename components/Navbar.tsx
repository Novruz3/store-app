import Link from "next/link";

const Navbar = () => {
  return (
    <div className="w-full h-16 bg-gray-200 border-2 border-gray-300 px-1 sm:px-4 flex justify-between items-center">
      <Link href="/" className="uppercase text-2xl font-bold cursor-pointer">
        Store App
      </Link>
      <ul className="flex justify-between gap-4">
        <Link href="/" className="cursor-pointer" prefetch>
          Home
        </Link>
        <Link href="/products" className="cursor-pointer" prefetch>
          Products
        </Link>
        <Link href="/create-product" className="cursor-pointer" prefetch>
          Add Product
        </Link>
      </ul>
    </div>
  );
};

export default Navbar;
