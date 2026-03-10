import Link from "next/link";

const NavLink = ({ href, title }) => {
  return (
    <Link
      href={href}
      className="block py-2 px-3 text-sm tracking-wider text-neutral-200/80 rounded-md hover:text-red-300 hover:bg-white/5 transition-colors md:p-0 md:hover:bg-transparent"
    >
      {title}
    </Link>
  );
};

export default NavLink;
