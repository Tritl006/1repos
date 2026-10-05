import { useCallback, useEffect, useState } from 'react';
import {
  Anchor,
  Boxes,
  ChevronRight,
  LogOut,
  Package,
  Pencil,
  Plus,
  RefreshCw,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORIES } from '@/data/catalog';
import type { CategoryId } from '@/data/types';
import {
  STATUS_COLORS,
  STATUS_LABELS,
  type Order,
  type OrderStatus,
  fetchOrders,
  updateOrderStatus,
} from '@/data/orders';
import {
  createProduct,
  deleteProduct,
  fetchProductRows,
  updateProduct,
  type ProductRow,
} from '@/data/productsApi';
import { formatPrice } from './Rating';

interface AdminPanelProps {
  onLogout: () => void;
}

type Tab = 'orders' | 'products';

const ORDER_STATUSES: OrderStatus[] = ['new', 'in_progress', 'completed'];

export function AdminPanel({ onLogout }: AdminPanelProps) {
  const [tab, setTab] = useState<Tab>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<ProductRow | null>(null);
  const [showForm, setShowForm] = useState(false);

  const loadOrders = useCallback(async () => {
    const data = await fetchOrders();
    setOrders(data);
  }, []);

  const loadProducts = useCallback(async () => {
    const data = await fetchProductRows();
    setProducts(data);
  }, []);

  useEffect(() => {
    setLoading(true);
    Promise.all([loadOrders(), loadProducts()]).finally(() => setLoading(false));
  }, [loadOrders, loadProducts]);

  const handleStatusChange = async (id: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o)),
    );
    await updateOrderStatus(id, status);
  };

  const handleSave = async (input: ProductFormInput) => {
    if (editing) {
      const ok = await updateProduct(editing.id, input);
      if (ok) {
        await loadProducts();
        setShowForm(false);
        setEditing(null);
      }
    } else {
      const row = await createProduct(input);
      if (row) {
        await loadProducts();
        setShowForm(false);
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Удалить товар?')) return;
    const ok = await deleteProduct(id);
    if (ok) await loadProducts();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Admin top bar */}
      <header className="bg-slate-950 text-white sticky top-0 z-30 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center">
              <Anchor size={20} className="text-white" />
            </div>
            <div>
              <div className="font-extrabold leading-none">
                Клёв<span className="text-emerald-400">Tech</span>{' '}
                <span className="text-slate-400 font-normal">· Админ</span>
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                Панель управления
              </div>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg px-3 py-2 transition"
          >
            <LogOut size={16} />
            Выйти
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-slate-200">
          <TabButton
            active={tab === 'orders'}
            onClick={() => setTab('orders')}
            icon={<ShoppingBag size={18} />}
            label="Заказы"
            count={orders.length}
          />
          <TabButton
            active={tab === 'products'}
            onClick={() => setTab('products')}
            icon={<Boxes size={18} />}
            label="Товары"
            count={products.length}
          />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20 text-slate-400">
            <RefreshCw size={24} className="animate-spin" />
            <span className="ml-3">Загрузка…</span>
          </div>
        ) : tab === 'orders' ? (
          <OrdersTab orders={orders} onStatusChange={handleStatusChange} />
        ) : (
          <ProductsTab
            products={products}
            onEdit={(p) => {
              setEditing(p);
              setShowForm(true);
            }}
            onDelete={handleDelete}
            onAdd={() => {
              setEditing(null);
              setShowForm(true);
            }}
          />
        )}
      </div>

      {showForm && (
        <ProductFormModal
          product={editing}
          onClose={() => {
            setShowForm(false);
            setEditing(null);
          }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  count: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition ${
        active
          ? 'border-emerald-500 text-emerald-600'
          : 'border-transparent text-slate-500 hover:text-slate-800'
      }`}
    >
      {icon}
      {label}
      <span
        className={`text-xs rounded-full px-2 py-0.5 ${
          active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
        }`}
      >
        {count}
      </span>
    </button>
  );
}

function OrdersTab({
  orders,
  onStatusChange,
}: {
  orders: Order[];
  onStatusChange: (id: string, status: OrderStatus) => void;
}) {
  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 py-20 text-center">
        <ShoppingBag size={40} className="mx-auto text-slate-300 mb-3" />
        <p className="text-slate-500">Заказов пока нет</p>
        <p className="text-slate-400 text-sm mt-1">
          Новые заказы будут появляться здесь автоматически
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 text-left text-xs font-semibold text-slate-500 uppercase">
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Дата</th>
              <th className="px-4 py-3">Имя</th>
              <th className="px-4 py-3">Телефон</th>
              <th className="px-4 py-3">Адрес</th>
              <th className="px-4 py-3">Состав</th>
              <th className="px-4 py-3">Сумма</th>
              <th className="px-4 py-3">Статус</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((o) => (
              <tr key={o.id} className="hover:bg-slate-50/50">
                <td className="px-4 py-3 text-slate-400 font-mono text-xs">
                  {o.id.slice(0, 8)}
                </td>
                <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                  {new Date(o.created_at).toLocaleString('ru-RU', {
                    day: '2-digit',
                    month: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </td>
                <td className="px-4 py-3 font-medium text-slate-900">
                  {o.customer_name}
                </td>
                <td className="px-4 py-3 text-slate-600">{o.phone}</td>
                <td className="px-4 py-3 text-slate-600 max-w-[160px] truncate">
                  {o.address}
                </td>
                <td className="px-4 py-3 text-slate-600 max-w-[220px]">
                  <div className="space-y-0.5">
                    {o.items.map((it, i) => (
                      <div key={i} className="text-xs truncate">
                        {it.title} × {it.quantity}
                      </div>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap">
                  {formatPrice(Number(o.total))}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex text-xs font-semibold px-2.5 py-1 rounded-full border ${STATUS_COLORS[o.status]}`}
                    >
                      {STATUS_LABELS[o.status]}
                    </span>
                    <select
                      value={o.status}
                      onChange={(e) =>
                        onStatusChange(o.id, e.target.value as OrderStatus)
                      }
                      className="text-xs border border-slate-200 rounded-lg px-2 py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {STATUS_LABELS[s]}
                        </option>
                      ))}
                    </select>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProductsTab({
  products,
  onEdit,
  onDelete,
  onAdd,
}: {
  products: ProductRow[];
  onEdit: (p: ProductRow) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}) {
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-slate-900">Управление товарами</h2>
        <button
          onClick={onAdd}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-4 py-2.5 transition shadow-sm"
        >
          <Plus size={18} />
          Добавить товар
        </button>
      </div>

      {products.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 py-16 text-center text-slate-500">
          <Package size={36} className="mx-auto text-slate-300 mb-2" />
          Товаров нет. Добавьте первый.
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-xl border border-slate-100 p-4 flex gap-3"
            >
              <img
                src={p.image}
                alt={p.title}
                className="w-16 h-16 rounded-lg object-cover bg-slate-100 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-slate-900 line-clamp-2 leading-snug">
                  {p.title}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">{p.category_label}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-emerald-700 font-bold text-sm">
                    {formatPrice(Number(p.price))}
                  </span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => onEdit(p)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => onDelete(p.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface ProductFormInput {
  title: string;
  category: CategoryId;
  categoryLabel: string;
  price: number;
  oldPrice?: number;
  image: string;
  description: string;
}

function ProductFormModal({
  product,
  onClose,
  onSave,
}: {
  product: ProductRow | null;
  onClose: () => void;
  onSave: (input: ProductFormInput) => void;
}) {
  const [form, setForm] = useState<ProductFormInput>({
    title: product?.title ?? '',
    category: (product?.category ?? 'spinning') as CategoryId,
    categoryLabel: product?.category_label ?? CATEGORIES[0].name,
    price: product ? Number(product.price) : 0,
    oldPrice: product?.old_price ? Number(product.old_price) : undefined,
    image: product?.image ?? '',
    description: product?.description ?? '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cat = CATEGORIES.find((c) => c.id === form.category);
    onSave({
      ...form,
      categoryLabel: cat?.name ?? form.categoryLabel,
      price: Number(form.price),
      oldPrice: form.oldPrice ? Number(form.oldPrice) : undefined,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-900">
            {product ? 'Редактировать товар' : 'Новый товар'}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <FormField label="Название">
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="form-input"
              placeholder="Спиннинг Shimano Catana FX"
            />
          </FormField>
          <FormField label="Категория">
            <select
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value as CategoryId })
              }
              className="form-input"
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </FormField>
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Цена (₽)">
              <input
                required
                type="number"
                value={form.price}
                onChange={(e) =>
                  setForm({ ...form, price: Number(e.target.value) })
                }
                className="form-input"
              />
            </FormField>
            <FormField label="Старая цена (₽)">
              <input
                type="number"
                value={form.oldPrice ?? ''}
                onChange={(e) =>
                  setForm({
                    ...form,
                    oldPrice: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
                className="form-input"
              />
            </FormField>
          </div>
          <FormField label="URL изображения">
            <input
              required
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="form-input"
              placeholder="https://…"
            />
          </FormField>
          <FormField label="Описание">
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="form-input min-h-[80px] resize-y"
              placeholder="Краткое описание товара"
            />
          </FormField>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 transition"
            >
              <ChevronRight size={18} />
              {product ? 'Сохранить' : 'Создать'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 px-5 py-3 transition"
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-slate-600 mb-1.5 block">
        {label}
      </span>
      {children}
    </label>
  );
}
