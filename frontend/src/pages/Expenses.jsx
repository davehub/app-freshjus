import { useEffect, useMemo, useState } from "react";
import { Pencil, Plus, Save, Trash2, X } from "lucide-react";
import api from "../services/api";

const emptyForm = {
  description: "",
  category: "ingredients",
  amount: "",
  paidBy: "toi",
  paymentMethod: "cash",
  expenseDate: new Date().toISOString().slice(0, 10),
};

const categories = {
  ingredients: "Ingredients",
  emballage: "Emballage",
  transport: "Transport",
  electricite: "Electricite",
  loyer: "Loyer",
  autre: "Autre",
};

const money = (value) => `${Number(value || 0).toLocaleString()} FCFA`;

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const totalExpenses = useMemo(
    () => expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0),
    [expenses]
  );

  const todayExpenses = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return expenses
      .filter((expense) => new Date(expense.expenseDate).toISOString().slice(0, 10) === today)
      .reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
  }, [expenses]);

  async function fetchExpenses() {
    try {
      setLoading(true);
      const response = await api.get("/expenses");
      setExpenses(response.data.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Impossible de charger les depenses");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(fetchExpenses, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: value,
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
      amount: Number(form.amount),
      expenseDate: new Date(form.expenseDate),
    };

    try {
      if (editingId) {
        await api.put(`/expenses/${editingId}`, payload);
      } else {
        await api.post("/expenses", payload);
      }

      resetForm();
      fetchExpenses();
    } catch (err) {
      setError(err.response?.data?.message || "Enregistrement impossible");
    }
  };

  const editExpense = (expense) => {
    setEditingId(expense._id);
    setForm({
      description: expense.description,
      category: expense.category,
      amount: expense.amount,
      paidBy: expense.paidBy,
      paymentMethod: expense.paymentMethod,
      expenseDate: new Date(expense.expenseDate).toISOString().slice(0, 10),
    });
  };

  const removeExpense = async (expenseId) => {
    if (!window.confirm("Supprimer cette depense ?")) return;

    try {
      await api.delete(`/expenses/${expenseId}`);
      fetchExpenses();
    } catch (err) {
      setError(err.response?.data?.message || "Suppression impossible");
    }
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-emerald-700">Charges</p>
          <h1 className="text-2xl font-bold text-gray-950">Depenses</h1>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-orange-200 bg-orange-50 px-4 py-3 text-sm text-orange-950">
            Aujourd'hui : <span className="font-semibold">{money(todayExpenses)}</span>
          </div>
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-950">
            Total : <span className="font-semibold">{money(totalExpenses)}</span>
          </div>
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
              {editingId ? "Modifier la depense" : "Nouvelle depense"}
            </h2>
            {editingId && (
              <button type="button" onClick={resetForm} className="rounded-md p-2 text-gray-500 hover:bg-gray-100" title="Annuler">
                <X size={18} />
              </button>
            )}
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">
              Description
              <input name="description" value={form.description} onChange={handleChange} required className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-orange-500" placeholder="Sucre, bouteilles, livraison..." />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm font-medium text-gray-700">
                Categorie
                <select name="category" value={form.category} onChange={handleChange} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-orange-500">
                  {Object.entries(categories).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Montant
                <input name="amount" type="number" min="0" value={form.amount} onChange={handleChange} required className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-orange-500" />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm font-medium text-gray-700">
                Paye par
                <select name="paidBy" value={form.paidBy} onChange={handleChange} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-orange-500">
                  <option value="toi">Toi</option>
                  <option value="Maman">Maman</option>
                </select>
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Paiement
                <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-orange-500">
                  <option value="cash">Cash</option>
                  <option value="Mobile money">Mobile money</option>
                </select>
              </label>
            </div>

            <label className="block text-sm font-medium text-gray-700">
              Date
              <input name="expenseDate" type="date" value={form.expenseDate} onChange={handleChange} required className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-orange-500" />
            </label>

            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-md bg-orange-500 px-4 py-2.5 font-semibold text-white hover:bg-orange-600">
              {editingId ? <Save size={18} /> : <Plus size={18} />}
              {editingId ? "Enregistrer" : "Ajouter"}
            </button>
          </div>
        </form>

        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
          <div className="grid grid-cols-[1.5fr_1fr_1fr_120px_92px] gap-3 border-b border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-600">
            <span>Description</span>
            <span>Categorie</span>
            <span>Date</span>
            <span>Montant</span>
            <span className="text-right">Actions</span>
          </div>

          {loading ? (
            <div className="px-4 py-8 text-center text-gray-500">Chargement...</div>
          ) : expenses.length === 0 ? (
            <div className="px-4 py-8 text-center text-gray-500">Aucune depense pour le moment</div>
          ) : (
            expenses.map((expense) => (
              <div key={expense._id} className="grid grid-cols-[1.5fr_1fr_1fr_120px_92px] items-center gap-3 border-b border-gray-100 px-4 py-3 text-sm last:border-b-0">
                <div>
                  <p className="font-semibold text-gray-950">{expense.description}</p>
                  <p className="text-xs text-gray-500">{expense.paidBy} - {expense.paymentMethod}</p>
                </div>
                <span>{categories[expense.category]}</span>
                <span>{new Date(expense.expenseDate).toLocaleDateString()}</span>
                <span className="font-semibold text-red-700">{money(expense.amount)}</span>
                <div className="flex justify-end gap-1">
                  <button onClick={() => editExpense(expense)} className="rounded-md p-2 text-gray-600 hover:bg-gray-100" title="Modifier">
                    <Pencil size={16} />
                  </button>
                  <button onClick={() => removeExpense(expense._id)} className="rounded-md p-2 text-red-600 hover:bg-red-50" title="Supprimer">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default Expenses;
