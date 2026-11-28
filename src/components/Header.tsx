import React, { useState } from 'react';
import {
  GraduationCap,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Facebook,
  Youtube,
  Send,
  Globe,
} from 'lucide-react';
import { CategoryKey, PageId } from '../data/exposeData';
import { MAIN_MENU_STRUCTURE, MenuSubItem, TopMenuItem } from '../data/menuStructure';
import { MENU_LABEL_BN, useLanguage } from '../i18n/LanguageContext';

export interface NavActionPayload {
  page: PageId;
  category?: CategoryKey;
  search?: string;
}

interface HeaderProps {
  currentPage: PageId;
  onNavigateAction: (payload: NavActionPayload) => void;
  onOpenAuth: () => void;
  userEmail: string | null;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigateAction,
  onOpenAuth,
  userEmail,
}) => {
  const { lang, setLang, t } = useLanguage();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openSubFlyout, setOpenSubFlyout] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);
  const [mobileSubExpanded, setMobileSubExpanded] = useState<string | null>(null);

  const labelText = (enLabel: string) =>
    lang === 'BN' ? MENU_LABEL_BN[enLabel] || enLabel : enLabel;

  const triggerNav = (payload: NavActionPayload) => {
    onNavigateAction(payload);
    setOpenDropdown(null);
    setOpenSubFlyout(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isTopActive = (item: TopMenuItem) => {
    if (item.id === 'home' && currentPage === 'home') return true;
    if (item.id === 'ebooks' && currentPage === 'ebooks') return true;
    if (item.id === 'jobs' && currentPage === 'jobs') return true;
    if (item.id === 'model-test' && currentPage === 'model-test') return true;
    if (item.id === 'free-resources' && currentPage === 'free-resources') return true;
    return false;
  };

  const handleSubItemClick = (sub: MenuSubItem) => {
    triggerNav({
      page: sub.page,
      category: sub.category,
      search: sub.search,
    });
  };

  return (
    <div className="sticky top-0 z-40 shadow-xs">
      {/* Top Dark Indigo/Navy Utility Strip */}
      <div className="bg-[#10153A] text-white text-xs">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 truncate">
            <GraduationCap className="w-3.5 h-3.5 text-[#F472B6] shrink-0" />
            <span className="font-medium tracking-wide truncate">
              {t('আজই শিখুন। আগামী গড়ুন।', 'Learn Today. Achieve Tomorrow.')}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => triggerNav({ page: 'elementor-export' })}
              className="hidden sm:inline hover:text-[#F472B6] transition-colors cursor-pointer"
            >
              {t('ওয়ার্ডপ্রেস / এলিমেন্টর', 'WP / Elementor')}
            </button>
            <span className="hidden sm:inline text-white/25">|</span>
            <button
              type="button"
              onClick={() => triggerNav({ page: 'contact' })}
              className="hover:text-[#F472B6] transition-colors cursor-pointer"
            >
              {t('সহায়তা', 'Help')}
            </button>
            <span className="text-white/25">|</span>
            <button
              type="button"
              onClick={() => triggerNav({ page: 'contact' })}
              className="hover:text-[#F472B6] transition-colors cursor-pointer"
            >
              {t('যোগাযোগ', 'Contact')}
            </button>
            <span className="hidden sm:inline text-white/25">|</span>
            <span className="hidden md:inline text-slate-300">
              {t('অনুসরণ করুন:', 'Follow Us:')}
            </span>
            <div className="hidden sm:flex items-center gap-1.5">
              <a
                href="#facebook"
                onClick={(e) => {
                  e.preventDefault();
                  triggerNav({ page: 'contact' });
                }}
                aria-label="Facebook"
                className="w-4 h-4 rounded-full bg-[#2540C8] hover:bg-[#C02080] text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-2.5 h-2.5" />
              </a>
              <a
                href="#youtube"
                onClick={(e) => {
                  e.preventDefault();
                  triggerNav({ page: 'contact' });
                }}
                aria-label="YouTube"
                className="w-4 h-4 rounded-full bg-[#C02080] hover:bg-[#9E1667] text-white flex items-center justify-center transition-colors"
              >
                <Youtube className="w-2.5 h-2.5" />
              </a>
              <a
                href="#telegram"
                onClick={(e) => {
                  e.preventDefault();
                  triggerNav({ page: 'contact' });
                }}
                aria-label="Telegram"
                className="w-4 h-4 rounded-full bg-[#2A3BC4] hover:bg-[#C02080] text-white flex items-center justify-center transition-colors"
              >
                <Send className="w-2.5 h-2.5" />
              </a>
              <a
                href="#website"
                onClick={(e) => {
                  e.preventDefault();
                  triggerNav({ page: 'elementor-export' });
                }}
                aria-label="Portal"
                className="w-4 h-4 rounded-full bg-[#304090] hover:bg-[#C02080] text-white flex items-center justify-center transition-colors"
              >
                <Globe className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main White Header Bar */}
      <header className="bg-white border-b border-[#E5E8F5]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            type="button"
            onClick={() => triggerNav({ page: 'home' })}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="w-9 h-9 rounded-lg bg-[#233488] text-white flex items-center justify-center shadow-xs">
              <GraduationCap className="w-5 h-5" />
            </span>
            <span className="font-display text-2xl font-extrabold tracking-tight text-[#233488]">
              Expose
            </span>
          </button>

          {/* Desktop 7-Item Navigation with Multi-Level Dropdowns */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-5 text-[13px] font-semibold"
            onMouseLeave={() => {
              setOpenDropdown(null);
              setOpenSubFlyout(null);
            }}
          >
            {MAIN_MENU_STRUCTURE.map((menu) => {
              const hasSub = Boolean(menu.items && menu.items.length > 0);
              const active = isTopActive(menu);
              const isOpen = openDropdown === menu.id;

              return (
                <div
                  key={menu.id}
                  className="relative"
                  onMouseEnter={() => {
                    setOpenDropdown(hasSub ? menu.id : null);
                    setOpenSubFlyout(null);
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      triggerNav({
                        page: menu.page,
                        category: menu.category,
                      })
                    }
                    className={`py-2 inline-flex items-center gap-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-[#C02080] border-[#C02080]'
                        : 'text-[#1F243D] border-transparent hover:text-[#C02080]'
                    }`}
                  >
                    <span>{labelText(menu.label)}</span>
                    {hasSub && <ChevronDown className="w-3.5 h-3.5 opacity-70" />}
                  </button>

                  {hasSub && isOpen && (
                    <div className="absolute left-0 top-full pt-1.5 w-60 z-50">
                      <div className="bg-white rounded-xl shadow-xl border border-[#E5E8F5] py-1.5 text-xs font-medium text-[#334155]">
                        {menu.items!.map((sub) => {
                          const hasChildren = Boolean(sub.children && sub.children.length > 0);
                          const flyoutOpen = openSubFlyout === sub.label;

                          return (
                            <div
                              key={sub.label}
                              className="relative"
                              onMouseEnter={() =>
                                setOpenSubFlyout(hasChildren ? sub.label : null)
                              }
                            >
                              <button
                                type="button"
                                onClick={() => handleSubItemClick(sub)}
                                className="w-full text-left px-4 py-2 hover:bg-[#FDF2F8] hover:text-[#C02080] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                              >
                                <span className="truncate">{labelText(sub.label)}</span>
                                <span className="flex items-center gap-1.5 shrink-0">
                                  {sub.badge && (
                                    <span className="text-[10px] font-semibold text-[#C02080]">
                                      {t('ফেজ ২', sub.badge)}
                                    </span>
                                  )}
                                  {hasChildren && (
                                    <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                                  )}
                                </span>
                              </button>

                              {/* Nested 3rd-level Flyout for Class 9–12 Streams */}
                              {hasChildren && flyoutOpen && (
                                <div className="absolute left-full top-0 pl-1 w-48 z-50">
                                  <div className="bg-white rounded-xl shadow-xl border border-[#E5E8F5] py-1.5 text-xs font-medium text-[#334155]">
                                    {sub.children!.map((child) => (
                                      <button
                                        key={child.label}
                                        type="button"
                                        onClick={() =>
                                          triggerNav({
                                            page: child.page,
                                            category: child.category,
                                            search: child.search,
                                          })
                                        }
                                        className="w-full text-left px-4 py-2 hover:bg-[#FDF2F8] hover:text-[#C02080] transition-colors cursor-pointer"
                                      >
                                        {labelText(child.label)}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Controls: BN/EN Active Pill + Outlined Login/Sign Up */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center p-0.5 rounded-full bg-[#ECEEF6] border border-[#E5E8F5]"
            >
              {(['BN', 'EN'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={lang === code}
                  onClick={() => setLang(code)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                    lang === code
                      ? 'bg-[#2540C8] text-white shadow-xs'
                      : 'text-[#4B526E] hover:text-[#1F243D]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-xl bg-white hover:bg-[#4A67F5] text-[#4A67F5] hover:text-white border-[1.5px] border-[#4A67F5] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                {userEmail
                  ? userEmail.split('@')[0]
                  : t('লগ ইন / সাইন আপ', 'Login / Sign Up')}
              </span>
            </button>

            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen((p) => !p)}
              className="lg:hidden p-2 rounded-lg border border-[#E5E8F5] text-[#1E2557]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Multi-Level Accordion Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E5E8F5] bg-white px-4 py-3 space-y-1 max-h-[80vh] overflow-y-auto">
            {MAIN_MENU_STRUCTURE.map((menu) => {
              const hasSub = Boolean(menu.items && menu.items.length > 0);
              const expanded = mobileExpandedId === menu.id;

              return (
                <div key={menu.id} className="border-b border-[#ECEEF6]/70 last:border-none">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        triggerNav({
                          page: menu.page,
                          category: menu.category,
                        })
                      }
                      className={`flex-1 text-left px-3 py-2.5 rounded-lg text-sm font-semibold ${
                        isTopActive(menu)
                          ? 'text-[#C02080]'
                          : 'text-[#1F243D]'
                      }`}
                    >
                      {labelText(menu.label)}
                    </button>
                    {hasSub && (
                      <button
                        type="button"
                        aria-label={`Expand ${menu.label}`}
                        onClick={() =>
                          setMobileExpandedId(expanded ? null : menu.id)
                        }
                        className="p-2 text-[#5A5F76]"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            expanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {hasSub && expanded && (
                    <div className="pl-4 pb-2 space-y-1">
                      {menu.items!.map((sub) => {
                        const hasChildren = Boolean(sub.children && sub.children.length > 0);
                        const subExpanded = mobileSubExpanded === sub.label;

                        return (
                          <div key={sub.label}>
                            <div className="flex items-center justify-between">
                              <button
                                type="button"
                                onClick={() => handleSubItemClick(sub)}
                                className="flex-1 text-left px-3 py-1.5 rounded-md text-xs font-medium text-[#334155] hover:bg-[#FDF2F8] hover:text-[#C02080]"
                              >
                                {labelText(sub.label)}
                                {sub.badge ? ` (${t('ফেজ ২', sub.badge)})` : ''}
                              </button>
                              {hasChildren && (
                                <button
                                  type="button"
                                  aria-label={`Expand ${sub.label}`}
                                  onClick={() =>
                                    setMobileSubExpanded(subExpanded ? null : sub.label)
                                  }
                                  className="p-1.5 text-[#5A5F76]"
                                >
                                  <ChevronDown
                                    className={`w-3.5 h-3.5 transition-transform ${
                                      subExpanded ? 'rotate-180' : ''
                                    }`}
                                  />
                                </button>
                              )}
                            </div>

                            {hasChildren && subExpanded && (
                              <div className="pl-4 py-1 space-y-1">
                                {sub.children!.map((child) => (
                                  <button
                                    key={child.label}
                                    type="button"
                                    onClick={() =>
                                      triggerNav({
                                        page: child.page,
                                        category: child.category,
                                        search: child.search,
                                      })
                                    }
                                    className="w-full text-left px-3 py-1.5 rounded-md text-xs text-[#5A5F76] hover:text-[#C02080]"
                                  >
                                    · {labelText(child.label)}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => triggerNav({ page: 'contact' })}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-[#1F243D] hover:bg-[#F4F5FA]"
            >
              {t('যোগাযোগ', 'Contact')}
            </button>
            <button
              type="button"
              onClick={() => triggerNav({ page: 'elementor-export' })}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-[#2540C8] hover:bg-[#EBF4FD]"
            >
              {t('ওয়ার্ডপ্রেস ও এলিমেন্টর এক্সপোর্ট', 'WP & Elementor Export')}
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth();
              }}
              className="w-full mt-2 py-2.5 rounded-xl bg-white hover:bg-[#4A67F5] text-[#4A67F5] hover:text-white border-[1.5px] border-[#4A67F5] text-sm font-medium transition-colors"
            >
              {userEmail
                ? `${t('অ্যাকাউন্ট', 'Account')} (${userEmail})`
                : t('লগ ইন / সাইন আপ', 'Login / Sign Up')}
            </button>
          </div>
        )}
      </header>
    </div>
  );
};
