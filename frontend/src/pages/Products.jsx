import { useEffect, useMemo, useState } from "react";
import { Check, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import api from "../services/api";

const emptyForm = {
  name: "",
  flavor: "Bissap",
  format: "sachet",
  price: "",
  stock: "",
  active: true,
};

const formatLabels = {
  sachet: "Sachet",
  pot_moitie: "Pot moitie",
  pot_plein: "Pot plein",
};

function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const stockTotal = useMemo(
    () => products.reduce((sum, product) => sum + Number(product.stock || 0), 0),
    [products]
  );

  async function fetchProducts() {
    try {
      setLoading(true);
      const response = await api.get("/products");
      setProducts(response.data.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Impossible de charger les produits");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(fetchProducts, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    };

    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
      } else {
        await api.post("/products", payload);
      }

      resetForm();
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Enregistrement impossible");
    }
  };

  const editProduct = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      flavor: product.flavor,
      format: product.format,
      price: product.price,
      stock: product.stock,
      active: product.active,
    });
  };

  const removeProduct = async (productId) => {
    if (!window.confirm("Supprimer ce produit ?")) return;

    try {
      await api.delete(`/products/${productId}`);
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Suppression impossible");
    }
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-emerald-700">Catalogue</p>
          <h1 className="text-2xl font-bold text-gray-950">Produits FreshJus</h1>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-950">
          <span className="font-semibold">{products.length}</span> produits ·{" "}
          <span className="font-semibold">{stockTotal}</span> unites en stock
        </div>
      </section>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <section className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <form onSubmit={handleSubmit} className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-semibold text-gray-950">
              {editingId ? "Modifier le produit" : "Nouveau produit"}
            </h2>
            {editingId && (
              <button type="button" onClick={resetForm} className="rounded-md p-2 text-gray-500 hover:bg-gray-100" title="Annuler">
                <X size={18} />
              </button>
            )}
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">
              Nom
              <input name="name" value={form.name} onChange={handleChange} required className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-orange-500" placeholder="Bissap frais 33cl" />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm font-medium text-gray-700">
                Parfum
                <select name="flavor" value={form.flavor} onChange={handleChange} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-orange-500">
                  <option value="Bissap">Bissap</option>
                  <option value="Gingembre">Gingembre</option>
                  <option value="Citron">Citron</option>
                </select>
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Format
                <select name="format" value={form.format} onChange={handleChange} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-orange-500">
                  <option value="sachet">Sachet</option>
                  <option value="pot_moitie">Pot moitie</option>
                  <option value="pot_plein">Pot plein</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm font-medium text-gray-700">
                Prix FCFA
                <input name="price" type="number" min="0" value={form.price} onChange={handleChange} required className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-orange-500" />
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Stock
                <input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} required className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-orange-500" />
              </label>
            </div>

            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <input name="active" type="checkbox" checked={form.active} onChange={handleChange} className="h-4 w-4 accent-orange-500" />
              Produit actif
            </label>

            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-md bg-orange-500 px-4 py-2.5 font-semibold text-white hover:bg-orange-600">
              {editingId ? <Save size={18} /> : <Plus size={18} />}
              {editingId ? "Enregistrer" : "Ajouter"}
            </button>
          </div>
        </form>

        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
          <div className="grid grid-cols-[1.6fr_1fr_1fr_90px_92px] gap-3 border-b border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-600">
            <span>Produit</span>
            <span>Format</span>
            <span>Prix</span>
            <span>Stock</span>
            <span className="text-right">Actions</span>
          </div>

          {loading ? (
            <div className="px-4 py-8 text-center text-gray-500">Chargement...</div>
          ) : products.length === 0 ? (
            <div className="px-4 py-8 text-center text-gray-500">Aucun produit pour le moment</div>
          ) : (
            products.map((product) => (
              <div key={product._id} className="grid grid-cols-[1.6fr_1fr_1fr_90px_92px] items-center gap-3 border-b border-gray-100 px-4 py-3 text-sm last:border-b-0">
                <div>
                  <p className="font-semibold text-gray-950">{product.name}</p>
                  <p className="text-xs text-gray-500">{product.flavor}</p>
                </div>
                <span>{formatLabels[product.format]}</span>
                <span>{Number(product.price).toLocaleString()} FCFA</span>
                <span className={product.stock <= 5 ? "font-semibold text-red-600" : "text-gray-700"}>
                  {product.stock}
                </span>
                <div className="flex justify-end gap-1">
                  <button onClick={() => editProduct(product)} className="rounded-md p-2 text-gray-600 hover:bg-gray-100" title="Modifier">
                    <Pencil size={16} />
                  </button>
                  <button onClick={() => removeProduct(product._id)} className="rounded-md p-2 text-red-600 hover:bg-red-50" title="Supprimer">
                    <Trash2 size={16} />
                  </button>
                  {product.active && <Check size={16} className="mt-2 text-emerald-600" />}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default Products;
