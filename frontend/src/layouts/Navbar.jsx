import { Bell, Menu, Search } from "lucide-react";

const Navbar = ({ setIsOpen }) => {
  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 px-4 py-4 backdrop-blur-md md:px-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-1 items-center gap-4">
          <button
            onClick={() => setIsOpen(true)}
            className="rounded-lg p-2 transition hover:bg-gray-100 lg:hidden"
            title="Menu"
          >
            <Menu size={24} />
          </button>

          <div className="hidden w-full max-w-md items-center gap-3 rounded-lg bg-gray-100 px-4 py-2 md:flex">
            <Search size={18} className="text-gray-500" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="relative rounded-lg p-2 transition hover:bg-gray-100" title="Notifications">
            <Bell size={22} />
            <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-red-500" />
          </button>
          <div className="flex items-center gap-3 rounded-lg bg-gray-100 px-3 py-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 font-bold text-white">
              FJ
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold">FreshJus</p>
              <p className="text-xs text-gray-500">Gestion</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
