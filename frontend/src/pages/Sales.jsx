import { useEffect, useMemo, useState } from "react";
import { Minus, Plus, Receipt, Trash2 } from "lucide-react";
import api from "../services/api";

const money = (value) => `${Number(value || 0).toLocaleString()} FCFA`;
const SALE_CREATED_EVENT = "freshjus:sale-created";

function Sales() {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [cart, setCart] = useState([]);
  const [seller, setSeller] = useState("toi");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const totalAmount = useMemo(
    () =>
      cart.reduce(
        (total, item) => total + Number(item.price || 0) * Number(item.quantity || 0),
        0
      ),
    [cart]
  );

  async function fetchData() {
    try {
      setLoading(true);
      const [productsResponse, salesResponse] = await Promise.all([
        api.get("/products"),
        api.get("/sales"),
      ]);
      setProducts(productsResponse.data.data.filter((product) => product.active));
      setSales(salesResponse.data.data);
      setMessage("");
    } catch (error) {
      setMessage(error.response?.data?.message || "Chargement impossible");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(fetchData, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const addToCart = (product) => {
    if (product.stock < 1) return;

    setCart((current) => {
      const existing = current.find((item) => item.productId === product._id);

      if (existing) {
        if (existing.quantity >= product.stock) return current;

        return current.map((item) =>
          item.productId === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...current,
        {
          productId: product._id,
          name: product.name,
          price: Number(product.price || 0),
          stock: Number(product.stock || 0),
          quantity: 1,
        },
      ];
    });
  };

  const changeQuantity = (productId, direction) => {
    setCart((current) =>
      current
        .map((item) => {
          if (item.productId !== productId) return item;

          const quantity = item.quantity + direction;
          return {
            ...item,
            quantity: Math.min(Math.max(quantity, 0), item.stock),
          };
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleSale = async () => {
    if (cart.length === 0 || saving) return;

    try {
      setSaving(true);
      const payload = {
        seller,
        paymentMethod,
        items: cart.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      };

      const response = await api.post("/sales", payload);
      setCart([]);
      setSales((current) => [response.data.data, ...current]);
      setMessage("Vente enregistree avec succes");
      window.dispatchEvent(new CustomEvent(SALE_CREATED_EVENT));
      window.localStorage.setItem(SALE_CREATED_EVENT, String(Date.now()));
      await fetchData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Erreur lors de la vente");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-emerald-700">Caisse</p>
          <h1 className="text-2xl font-bold text-gray-950">Nouvelle vente</h1>
        </div>
        <div className="flex gap-3">
          <select value={seller} onChange={(e) => setSeller(e.target.value)} className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-orange-500">
            <option value="toi">Toi</option>
            <option value="Maman">Maman</option>
          </select>
          <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-orange-500">
            <option value="cash">Cash</option>
            <option value="Mobile money">Mobile money</option>
          </select>
        </div>
      </section>

      {message && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {message}
        </div>
      )}

      <section className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {loading ? (
              <div className="rounded-lg border border-gray-200 bg-white p-5 text-gray-500">Chargement...</div>
            ) : (
              products.map((product) => {
                const inCart = cart.find((item) => item.productId === product._id)?.quantity || 0;
                const disabled = product.stock <= inCart;

                return (
                  <button
                    key={product._id}
                    onClick={() => addToCart(product)}
                    disabled={disabled}
                    className="rounded-lg border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:border-orange-300 hover:shadow disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="font-semibold text-gray-950">{product.name}</h2>
                        <p className="text-sm text-gray-500">{product.flavor}</p>
                      </div>
                      <span className="rounded-md bg-orange-50 px-2 py-1 text-sm font-semibold text-orange-700">
                        {money(product.price)}
                      </span>
                    </div>
                    <p className="mt-4 text-sm text-gray-600">Stock disponible : {product.stock - inCart}</p>
                  </button>
                );
              })
            )}
          </div>

          <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center gap-2 border-b border-gray-200 px-4 py-3">
              <Receipt size={18} className="text-orange-500" />
              <h2 className="font-semibold text-gray-950">Dernieres ventes</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {sales.length === 0 ? (
                <p className="px-4 py-6 text-sm text-gray-500">Aucune vente enregistree</p>
              ) : (
                sales.slice(0, 6).map((sale) => (
                  <div key={sale._id} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                    <div>
                      <p className="font-medium text-gray-950">
                        {sale.items.map((item) => item.product?.name || "Produit").join(", ")}
                      </p>
                      <p className="text-xs text-gray-500">
                        {sale.seller} - {sale.paymentMethod} - {new Date(sale.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <span className="font-semibold text-gray-950">
                      {money(sale.totalAmount)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <aside className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-semibold text-gray-950">Panier</h2>
            {cart.length > 0 && (
              <button onClick={() => setCart([])} className="rounded-md p-2 text-red-600 hover:bg-red-50" title="Vider le panier">
                <Trash2 size={18} />
              </button>
            )}
          </div>

          {cart.length === 0 ? (
            <p className="rounded-lg border border-dashed border-gray-300 px-4 py-8 text-center text-sm text-gray-500">
              Selectionne un produit pour commencer.
            </p>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div key={item.productId} className="rounded-lg border border-gray-200 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-gray-950">{item.name}</p>
                      <p className="text-sm text-gray-500">{money(item.price)}</p>
                    </div>
                    <p className="font-semibold text-gray-950">
                      {money(Number(item.price) * Number(item.quantity))}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <button onClick={() => changeQuantity(item.productId, -1)} className="rounded-md border border-gray-300 p-2 hover:bg-gray-50" title="Diminuer">
                      <Minus size={16} />
                    </button>
                    <span className="w-10 text-center font-semibold">{item.quantity}</span>
                    <button onClick={() => changeQuantity(item.productId, 1)} className="rounded-md border border-gray-300 p-2 hover:bg-gray-50" title="Augmenter">
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              ))}

              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between text-lg font-bold text-gray-950">
                  <span>Total</span>
                  <span>{money(totalAmount)}</span>
                </div>
                <button
                  onClick={handleSale}
                  disabled={saving}
                  className="mt-4 w-full rounded-md bg-orange-500 px-4 py-3 font-semibold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? "Enregistrement..." : "Valider la vente"}
                </button>
              </div>
            </div>
          )}
        </aside>
      </section>
    </div>
  );
}

export default Sales;
