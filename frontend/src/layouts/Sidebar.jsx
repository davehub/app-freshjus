import { NavLink } from "react-router-dom";
import { BadgeDollarSign, GlassWater, LayoutDashboard, ReceiptText, X } from "lucide-react";

const menus = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Produits",
    path: "/products",
    icon: GlassWater,
  },
  {
    name: "Ventes",
    path: "/sales",
    icon: BadgeDollarSign,
  },
  {
    name: "Depenses",
    path: "/expenses",
    icon: ReceiptText,
  },
];

const Sidebar = ({ isOpen, setIsOpen }) => {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-64 flex-col bg-white shadow-lg transition-transform duration-300 ease-in-out lg:sticky lg:h-screen lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
          <h1 className="text-2xl font-bold tracking-wide">
            <span className="text-orange-500">Fresh</span>Jus
          </h1>

          <button
            onClick={() => setIsOpen(false)}
            className="rounded-md p-2 transition hover:bg-gray-100 lg:hidden"
            title="Fermer"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="mt-6 flex-1 space-y-2 overflow-y-auto px-4 pb-4">
          {menus.map((menu) => {
            const Icon = menu.icon;

            return (
              <NavLink
                to={menu.path}
                key={menu.name}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-4 rounded-lg px-4 py-3 transition-all ${
                    isActive
                      ? "bg-orange-500 text-white shadow-sm"
                      : "text-gray-600 hover:bg-orange-50 hover:text-orange-700"
                  }`
                }
              >
                <Icon size={22} />
                <span className="font-medium">{menu.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto p-4">
          <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-4">
            <p className="text-sm text-emerald-700">Statut</p>
            <p className="font-semibold text-emerald-950">Boutique active</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
