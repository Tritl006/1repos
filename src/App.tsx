import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Sidebar } from '@/components/Sidebar';
import { ProductCard } from '@/components/ProductCard';
import { QuickViewModal } from '@/components/QuickViewModal';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { AiAssistant } from '@/components/AiAssistant';
import { Footer } from '@/components/Footer';
import { AdminLogin } from '@/components/AdminLogin';
import { AdminPanel } from '@/components/AdminPanel';
import { supabase } from '@/lib/supabase';
import { PROMO_CODES } from '@/data/catalog';
import { fetchProducts } from '@/data/productsApi';
import type { Session } from '@supabase/supabase-js';
import type { CartItem, CategoryId, FishingType, Product, SortOption } from '@/data/types';

interface Filters {
  categories: CategoryId[];
  fishingTypes: FishingType[];
  priceMax: number;
  sort: SortOption;
}

const DEFAULT_FILTERS: Filters = {
  categories: [],
  fishingTypes: [],
  priceMax: 50000,
  sort: 'popular',
};

function usePathname(): [string, (r: string) => void] {
  const getPath = () => window.location.pathname || '/';
  const [path, setPath] = useState(getPath);
  useEffect(() => {
    const onPop = () => setPath(getPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const navigate = useCallback((r: string) => {
    window.history.pushState({}, '', r);
    setPath(r);
    window.scrollTo(0, 0);
  }, []);
  return [path, navigate];
}

function App() {
  const [path, navigate] = usePathname();
  const isAdminRoute = path === '/admin' || path.startsWith('/admin');

  const [session, setSession] = useState<Session | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setCheckingSession(false);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => subscription.unsubscribe();
  }, []);

  if (isAdminRoute) {
    if (checkingSession) {
      return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">
          Проверка доступа…
        </div>
      );
    }
    if (!session) {
      return (
        <AdminLogin
          onSuccess={() => setSession(null)}
          onBack={() => navigate('/')}
        />
      );
    }
    return <AdminPanel onLogout={async () => {
      await supabase.auth.signOut();
      setSession(null);
      navigate('/');
    }} />;
  }

  return <Storefront onAdminAccess={() => navigate('/admin')} />;
}

function Storefront({ onAdminAccess }: { onAdminAccess: () => void }) {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [promo, setPromo] = useState('');
  const [discount, setDiscount] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const catalogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchProducts().then((p) => {
      setProducts(p);
      setLoadingProducts(false);
    });
  }, []);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const subtotal = cart.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const total = subtotal - Math.round(subtotal * discount);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (filters.categories.length && !filters.categories.includes(p.category))
        return false;
      if (
        filters.fishingTypes.length &&
        !p.fishingTypes.some((t) => filters.fishingTypes.includes(t))
      )
        return false;
      if (p.price > filters.priceMax) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (
          !p.title.toLowerCase().includes(q) &&
          !p.categoryLabel.toLowerCase().includes(q) &&
          !p.description.toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    });

    switch (filters.sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'discount':
        list = [...list].sort((a, b) => {
          const da = a.oldPrice ? 1 - a.price / a.oldPrice : 0;
          const db = b.oldPrice ? 1 - b.price / b.oldPrice : 0;
          return db - da;
        });
        break;
      default:
        list = [...list].sort((a, b) => b.popular - a.popular);
    }
    return list;
  }, [filters, search, products]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const addToCart = (p: Product) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.product.id === p.id);
      if (ex) {
        return prev.map((i) =>
          i.product.id === p.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { product: p, quantity: 1 }];
    });
    showToast(`«${p.title}» добавлен в корзину`);
  };

  const changeQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === id ? { ...i, quantity: i.quantity + delta } : i,
        )
        .filter((i) => i.quantity > 0),
    );
  };

  const removeItem = (id: number) =>
    setCart((prev) => prev.filter((i) => i.product.id !== id));

  const toggleWishlist = (id: number) =>
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const applyPromo = (code: string) => {
    const key = Object.keys(PROMO_CODES).find(
      (k) => k.toLowerCase() === code.toLowerCase(),
    );
    if (key) {
      setPromo(key);
      setDiscount(PROMO_CODES[key]);
      showToast(`Промокод применён: скидка ${Math.round(PROMO_CODES[key] * 100)}%`);
    } else {
      setPromo('');
      setDiscount(0);
      showToast('Промокод не найден');
    }
  };

  const selectCategory = (id: CategoryId | 'all') => {
    setFilters((f) => ({
      ...f,
      categories: id === 'all' ? [] : [id],
    }));
    scrollToCatalog();
  };

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const updateFilters = (f: Partial<Filters>) =>
    setFilters((prev) => ({ ...prev, ...f }));

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  const handleCheckoutSuccess = () => {
    setCart([]);
    setPromo('');
    setDiscount(0);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        search={search}
        onSearch={setSearch}
        onCategorySelect={selectCategory}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCatalog={scrollToCatalog}
        activeCategory={
          filters.categories.length === 1 ? filters.categories[0] : 'all'
        }
      />

      <Hero onOpenCatalog={scrollToCatalog} />

      {/* AI Assistant */}
      <AiAssistant onAddToCart={addToCart} products={products} />

      {/* Catalog */}
      <section ref={catalogRef} className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Каталог товаров
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              {loadingProducts
                ? 'Загрузка…'
                : `${filtered.length} ${plural(filtered.length, ['товар', 'товара', 'товаров'])} в наличии`}
            </p>
          </div>
          <button
            onClick={() => setFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:border-emerald-400 transition"
          >
            <SlidersHorizontal size={16} />
            Фильтры
          </button>
        </div>

        <div className="flex gap-8">
          <Sidebar
            filters={filters}
            onChange={updateFilters}
            onReset={resetFilters}
            mobileOpen={filtersOpen}
            onCloseMobile={() => setFiltersOpen(false)}
          />

          <div className="flex-1 min-w-0">
            {loadingProducts ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-2xl border border-slate-100 overflow-hidden animate-pulse"
                  >
                    <div className="aspect-[4/3] bg-slate-200" />
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-slate-200 rounded w-3/4" />
                      <div className="h-3 bg-slate-200 rounded w-1/2" />
                      <div className="h-8 bg-slate-200 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-100 py-20 text-center">
                <p className="text-slate-500">
                  Ничего не найдено. Попробуйте изменить фильтры.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-4 text-emerald-600 font-medium text-sm hover:underline"
                >
                  Сбросить фильтры
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
                {filtered.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    inWishlist={wishlist.includes(p.id)}
                    onAddToCart={addToCart}
                    onQuickView={setQuickView}
                    onToggleWishlist={toggleWishlist}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer
        onCategorySelect={selectCategory}
        onAdminAccess={onAdminAccess}
      />

      {/* Overlays */}
      <QuickViewModal
        product={quickView}
        inWishlist={quickView ? wishlist.includes(quickView.id) : false}
        onClose={() => setQuickView(null)}
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        promo={promo}
        discount={discount}
        onClose={() => setCartOpen(false)}
        onQty={changeQty}
        onRemove={removeItem}
        onApplyPromo={applyPromo}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={cart}
        total={total}
        onClose={() => setCheckoutOpen(false)}
        onSuccess={handleCheckoutSuccess}
      />

      {/* Wishlist drawer */}
      {wishlistOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
            onClick={() => setWishlistOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-slate-50 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 bg-slate-900 text-white">
              <h2 className="font-bold text-lg">Избранное</h2>
              <button
                onClick={() => setWishlistOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-800"
              >
                ✕
              </button>
            </div>
            {wishlistProducts.length === 0 ? (
              <div className="flex-1 flex items-center justify-center text-center text-slate-500 px-6">
                <p>В избранном пока пусто. Нажмите на сердечко на товаре, чтобы добавить.</p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {wishlistProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex gap-3 bg-white rounded-xl border border-slate-100 p-3"
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-20 h-20 rounded-lg object-cover bg-slate-100"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-slate-900 line-clamp-2">
                        {p.title}
                      </h4>
                      <div className="text-emerald-700 font-bold text-sm mt-1">
                        {p.price.toLocaleString('ru-RU')} ₽
                      </div>
                      <button
                        onClick={() => addToCart(p)}
                        className="mt-2 text-xs font-semibold text-emerald-600 hover:text-emerald-500"
                      >
                        В корзину →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[70] bg-slate-900 text-white text-sm font-medium px-5 py-3 rounded-xl shadow-2xl animate-[fadeUp_0.2s_ease-out]">
          {toast}
        </div>
      )}
    </div>
  );
}

function plural(n: number, forms: [string, string, string]): string {
  const n10 = n % 10;
  const n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return forms[0];
  if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return forms[1];
  return forms[2];
}

export default App;
