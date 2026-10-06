import { useState } from 'react';
import {
  Facebook,
  Instagram,
  Send,
  ShieldCheck,
  X,
  Youtube,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CATEGORIES } from '@/data/catalog';
import type { CategoryId } from '@/data/types';

interface FooterProps {
  onCategorySelect: (id: CategoryId | 'all') => void;
  onAdminAccess: () => void;
}

type InfoModal = 'about' | 'delivery' | 'warranty' | 'contacts' | null;

export function Footer({ onCategorySelect, onAdminAccess }: FooterProps) {
  const [modal, setModal] = useState<InfoModal>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [easterEgg, setEasterEgg] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const launchConfetti = () => {
    const end = Date.now() + 2500;
    const colors = ['#10b981', '#fbbf24', '#38bdf8', '#a78bfa'];
    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 70,
        origin: { x: 0, y: 0.6 },
        colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 70,
        origin: { x: 1, y: 0.6 },
        colors,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.5 },
      colors,
    });
    frame();
  };

  const handleInstagram = () => {
    launchConfetti();
    setEasterEgg(true);
  };

  const handleFacebook = () => {
    showToast('Упс! Страница недоступна. Рыба перекусила кабель 🐟🔌');
  };

  const handleInfoClick = (item: string) => {
    if (item === 'О магазине') setModal('about');
    else if (item === 'Доставка и оплата') setModal('delivery');
    else if (item === 'Гарантия') setModal('warranty');
    else if (item === 'Контакты') setModal('contacts');
  };

  const socialLinks = [
    {
      icon: Instagram,
      onClick: handleInstagram,
      label: 'Instagram',
      classes: 'hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500',
    },
    {
      icon: Youtube,
      href: 'https://youtu.be/dQw4w9WgXcQ?si=BOVTjaVrXacU1iwn',
      label: 'YouTube',
      classes: 'hover:bg-red-600',
    },
    {
      icon: Send,
      href: 'https://t.me/Tritl006',
      label: 'Telegram',
      classes: 'hover:bg-sky-500',
    },
    {
      icon: Facebook,
      onClick: handleFacebook,
      label: 'Facebook',
      classes: 'hover:bg-blue-600',
    },
  ];

  const infoItems = ['О магазине', 'Доставка и оплата', 'Гарантия', 'Контакты'];

  return (
    <footer className="bg-slate-950 text-slate-400 mt-16">
      <div className="mx-auto max-w-7xl px-4 py-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center">
              <span className="text-white font-bold">К</span>
            </div>
            <div className="text-white font-extrabold text-lg">
              Клёв<span className="text-emerald-400">Tech</span>
            </div>
          </div>
          <p className="text-sm leading-relaxed">
            Магазин снастей и экипировки для рыболовов. Всё для успешной рыбалки
            в одном месте.
          </p>
          <div className="flex gap-2 mt-4">
            {socialLinks.map((s) => {
              const Icon = s.icon;
              const baseClass = `w-9 h-9 rounded-lg bg-slate-800 ${s.classes} flex items-center justify-center text-slate-300 hover:text-white transition-all duration-200 hover:scale-110 cursor-pointer`;
              if (s.href) {
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={baseClass}
                    aria-label={s.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              }
              return (
                <button
                  key={s.label}
                  onClick={s.onClick}
                  className={baseClass}
                  aria-label={s.label}
                >
                  <Icon size={18} />
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Каталог</h4>
          <ul className="space-y-2 text-sm">
            {CATEGORIES.slice(0, 4).map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => onCategorySelect(c.id)}
                  className="hover:text-emerald-400 transition"
                >
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Информация</h4>
          <ul className="space-y-2 text-sm">
            {infoItems.map((x) => (
              <li key={x}>
                <button
                  onClick={() => handleInfoClick(x)}
                  className="hover:text-emerald-400 transition"
                >
                  {x}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div id="footer-contacts">
          <h4 className="text-white font-semibold text-sm mb-3">Контакты</h4>
          <ul className="space-y-2 text-sm">
            <li>8 (800) 555-35-35</li>
            <li>г. Назрань ул. 12 А</li>
            <li>пн–вс: 9:00 – 21:00</li>
            <li>info@klevtech.ru</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-5 text-xs text-slate-500 flex flex-col sm:flex-row justify-between gap-2">
          <span>© 2026 КлёвTech. Все права защищены.</span>
          <div className="flex items-center gap-4">
            <span>Сделано с любовью к рыбалке</span>
            <button
              onClick={onAdminAccess}
              className="inline-flex items-center gap-1 text-slate-500 hover:text-emerald-400 transition"
            >
              <ShieldCheck size={12} />
              Вход для администратора
            </button>
          </div>
        </div>
      </div>

      {/* Info Modal */}
      {modal && <InfoModalContent modal={modal} onClose={() => setModal(null)} />}

      {/* Easter Egg Modal */}
      {easterEgg && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
            onClick={() => setEasterEgg(false)}
          />
          <div className="relative bg-gradient-to-br from-amber-50 via-white to-emerald-50 rounded-2xl shadow-2xl w-full max-w-md p-8 text-center animate-[fadeUp_0.3s_ease-out]">
            <button
              onClick={() => setEasterEgg(false)}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition"
            >
              <X size={18} />
            </button>
            <div className="text-5xl mb-4">🎉</div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Поздравляем, вы поймали Золотую Рыбку!
            </h2>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Вы нашли секретную пасхалку. Держите скидку 10% по промокоду:
            </p>
            <div className="mt-4 inline-block rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-white font-extrabold text-lg tracking-wider px-6 py-3 shadow-lg">
              GOLDENFISH
            </div>
            <p className="text-xs text-slate-400 mt-3">
              Введите промокод в корзине при оформлении заказа
            </p>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[90] bg-slate-900 text-white text-sm font-medium px-5 py-3 rounded-xl shadow-2xl animate-[fadeUp_0.2s_ease-out]">
          {toast}
        </div>
      )}
    </footer>
  );
}

function InfoModalContent({
  modal,
  onClose,
}: {
  modal: InfoModal;
  onClose: () => void;
}) {
  if (!modal) return null;

  const content: Record<Exclude<InfoModal, null>, { title: string; body: React.ReactNode }> = {
    about: {
      title: 'О магазине КлёвTech',
      body: (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            <strong className="text-slate-900">КлёвTech</strong> — современный
            рыболовный магазин, где традиции встречаются с технологиями.
          </p>
          <p>
            Мы предлагаем снасти, экипировку и электронику от ведущих брендов:
            Shimano, Daiwa, Rapala, Deeper и других. Наш уникальный
            <strong className="text-emerald-600"> ИИ-помощник</strong> подберёт
            идеальный комплект снастей под любой тип водоёма, вид рыбы и сезон
            ловли.
          </p>
          <p>
            Более 5000 довольных рыболовов по всей России уже оценили качество
            наших товаров и сервис. Мы знаем, что нужно для отличного клёва!
          </p>
        </div>
      ),
    },
    delivery: {
      title: 'Доставка и оплата',
      body: (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <div className="flex gap-3">
            <span className="text-emerald-600 font-bold shrink-0">📦</span>
            <p>
              <strong className="text-slate-900">Доставка по всей России</strong>{' '}
              от 1 дня. Работаем через СДЭК и Почту РФ. Бесплатная доставка при
              заказе от 5000 ₽.
            </p>
          </div>
          <div className="flex gap-3">
            <span className="text-emerald-600 font-bold shrink-0">💳</span>
            <p>
              <strong className="text-slate-900">Оплата картой онлайн</strong>{' '}
              на сайте или при получении. Принимаем Visa, Mastercard, МИР.
            </p>
          </div>
          <div className="flex gap-3">
            <span className="text-emerald-600 font-bold shrink-0">🏃</span>
            <p>
              <strong className="text-slate-900">Самовывоз</strong> — г. Назрань,
              ул. 12 А. Готовим заказ к выдаче в течение 30 минут.
            </p>
          </div>
        </div>
      ),
    },
    warranty: {
      title: 'Гарантия качества',
      body: (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <div className="flex gap-3">
            <span className="text-emerald-600 font-bold shrink-0">✓</span>
            <p>
              <strong className="text-slate-900">100% гарантия</strong> на
              удилища и катушки — 2 года. На электронику (эхолоты) — 1 год.
            </p>
          </div>
          <div className="flex gap-3">
            <span className="text-emerald-600 font-bold shrink-0">↩</span>
            <p>
              <strong className="text-slate-900">Лёгкий возврат</strong> в
              течение 14 дней, если товар не подошёл. Вернём деньги или обменяем
              без вопросов.
            </p>
          </div>
          <div className="flex gap-3">
            <span className="text-emerald-600 font-bold shrink-0">🔧</span>
            <p>
              <strong className="text-slate-900">Сервисное обслуживание</strong>{' '}
              — ремонт и настройка катушек в нашем сервис-центре.
            </p>
          </div>
        </div>
      ),
    },
    contacts: {
      title: 'Контакты',
      body: (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <div className="flex gap-3">
            <span className="text-emerald-600 font-bold shrink-0">📍</span>
            <p>
              <strong className="text-slate-900">Адрес:</strong> г. Назрань,
              ул. 12 А
            </p>
          </div>
          <div className="flex gap-3">
            <span className="text-emerald-600 font-bold shrink-0">📞</span>
            <p>
              <strong className="text-slate-900">Телефон:</strong>{' '}
              <a href="tel:88005553535" className="text-emerald-600 hover:underline">
                8 (800) 555-35-35
              </a>
            </p>
          </div>
          <div className="flex gap-3">
            <span className="text-emerald-600 font-bold shrink-0">✉</span>
            <p>
              <strong className="text-slate-900">Email:</strong>{' '}
              <a
                href="mailto:info@klevtech.ru"
                className="text-emerald-600 hover:underline"
              >
                info@klevtech.ru
              </a>
            </p>
          </div>
          <div className="flex gap-3">
            <span className="text-emerald-600 font-bold shrink-0">🕐</span>
            <p>
              <strong className="text-slate-900">График работы:</strong>{' '}
              пн–вс, 9:00 – 21:00. Интернет-магазин принимает заказы 24/7.
            </p>
          </div>
        </div>
      ),
    },
  };

  const { title, body } = content[modal];

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto animate-[fadeUp_0.25s_ease-out]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 sticky top-0 bg-white rounded-t-2xl">
          <h2 className="font-bold text-lg text-slate-900">{title}</h2>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 transition"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-6">{body}</div>
      </div>
    </div>
  );
}
