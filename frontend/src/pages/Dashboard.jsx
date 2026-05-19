import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Banknote,
  Boxes,
  ReceiptText,
  TrendingUp,
  WalletCards,
} from "lucide-react";
import api from "../services/api";

const money = (value) => `${Number(value || 0).toLocaleString()} FCFA`;
const SALE_CREATED_EVENT = "freshjus:sale-created";

function Dashboard() {
  const [stats, setStats] = useState({
    totalSales: 0,
    totalExpenses: 0,
    netProfit: 0,
    totalTransactions: 0,
    totalStock: 0,
    todaySales: 0,
    todayExpenses: 0,
    todayProfit: 0,
    lowStockProducts: [],
    recentSales: [],
    recentExpenses: [],
  });
  const [error, setError] = useState("");

  async function fetchDashboard() {
    try {
      const response = await api.get("/dashboard");
      setStats(response.data.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Dashboard indisponible");
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(fetchDashboard, 0);
    const interval = window.setInterval(fetchDashboard, 5000);

    const refreshDashboard = () => {
      fetchDashboard();
    };

    const refreshWhenVisible = () => {
      if (!document.hidden) {
        fetchDashboard();
      }
    };

    const refreshFromStorage = (event) => {
      if (event.key === SALE_CREATED_EVENT) {
        fetchDashboard();
      }
    };

    window.addEventListener(SALE_CREATED_EVENT, refreshDashboard);
    window.addEventListener("focus", refreshDashboard);
    window.addEventListener("storage", refreshFromStorage);
    document.addEventListener("visibilitychange", refreshWhenVisible);

    return () => {
      window.clearTimeout(timer);
      window.clearInterval(interval);
      window.removeEventListener(SALE_CREATED_EVENT, refreshDashboard);
      window.removeEventListener("focus", refreshDashboard);
      window.removeEventListener("storage", refreshFromStorage);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, []);

  const cards = [
    {
      title: "Ventes totales",
      value: money(stats.totalSales),
      icon: Banknote,
      tone: "text-emerald-700 bg-emerald-50",
    },
    {
      title: "Depenses",
      value: money(stats.totalExpenses),
      icon: ReceiptText,
      tone: "text-red-700 bg-red-50",
    },
    {
      title: "Benefice net",
      value: money(stats.netProfit),
      icon: TrendingUp,
      tone: stats.netProfit >= 0 ? "text-emerald-700 bg-emerald-50" : "text-red-700 bg-red-50",
    },
    {
      title: "Ventes du jour",
      value: money(stats.todaySales),
      icon: WalletCards,
      tone: "text-orange-700 bg-orange-50",
    },
    {
      title: "Transactions",
      value: stats.totalTransactions,
      icon: ReceiptText,
      tone: "text-sky-700 bg-sky-50",
    },
    {
      title: "Stock total",
      value: stats.totalStock,
      icon: Boxes,
      tone: "text-violet-700 bg-violet-50",
    },
  ];

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-emerald-700">Vue globale</p>
          <h1 className="text-2xl font-bold text-gray-950">Tableau de bord</h1>
        </div>
      </section>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
              <div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-lg ${card.tone}`}>
                <Icon size={22} />
              </div>
              <p className="text-sm text-gray-500">{card.title}</p>
              <p className="mt-1 text-2xl font-bold text-gray-950">{card.value}</p>
            </div>
          );
        })}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-4 py-3">
            <h2 className="font-semibold text-gray-950">Dernieres ventes</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {stats.recentSales.length === 0 ? (
              <p className="px-4 py-8 text-sm text-gray-500">Aucune vente enregistree</p>
            ) : (
              stats.recentSales.map((sale) => (
                <div key={sale._id} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                  <div>
                    <p className="font-medium text-gray-950">{sale.seller}</p>
                    <p className="text-xs text-gray-500">
                      {sale.paymentMethod} - {new Date(sale.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <span className="font-semibold text-gray-950">{money(sale.totalAmount)}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-200 px-4 py-3">
              <h2 className="font-semibold text-gray-950">Resume benefice</h2>
            </div>
            <div className="space-y-3 p-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Ventes du jour</span>
                <span className="font-semibold text-gray-950">{money(stats.todaySales)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Depenses du jour</span>
                <span className="font-semibold text-red-700">{money(stats.todayExpenses)}</span>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-3">
                <span className="font-medium text-gray-950">Benefice du jour</span>
                <span className={stats.todayProfit >= 0 ? "font-bold text-emerald-700" : "font-bold text-red-700"}>
                  {money(stats.todayProfit)}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center gap-2 border-b border-gray-200 px-4 py-3">
              <AlertTriangle size={18} className="text-orange-500" />
              <h2 className="font-semibold text-gray-950">Stock faible</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {stats.lowStockProducts.length === 0 ? (
                <p className="px-4 py-8 text-sm text-gray-500">Aucun produit critique</p>
              ) : (
                stats.lowStockProducts.map((product) => (
                  <div key={product._id} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                    <div>
                      <p className="font-medium text-gray-950">{product.name}</p>
                      <p className="text-xs text-gray-500">{product.flavor}</p>
                    </div>
                    <span className="rounded-md bg-red-50 px-2 py-1 font-semibold text-red-700">
                      {product.stock}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
