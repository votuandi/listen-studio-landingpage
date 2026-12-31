"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { href: "/", label: "Trang chủ" },
  { href: "/#tinh-nang", label: "Tính năng" },
  { href: "/#bang-gia", label: "Gói Pro" },
  { href: "/support", label: "Hỗ trợ" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top announcement banner */}
      <div className="bg-primary text-white text-center px-4 py-2 text-xs sm:text-sm font-semibold">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#FFD56B]" />
          Ứng dụng dành riêng cho Giáo viên tiếng Anh · Hoạt động 100% offline trên iOS &amp; Android
        </span>
      </div>

      {/* Main glass navbar */}
      <div className="bg-white/85 backdrop-blur-lg border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <img
              src="/images/app-icon.png"
              alt="Listening Studio"
              className="w-10 h-10 rounded-xl shadow-sm group-hover:scale-105 transition-transform"
            />
            <span className="font-heading font-extrabold text-xl tracking-tight text-ink">
              Listening <span className="text-primary">Studio</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                    active
                      ? "bg-primary-soft text-primary"
                      : "text-muted hover:text-ink hover:bg-surfaceSubtle"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/#tai-ung-dung"
              className="tactile-btn inline-flex items-center justify-center px-5 py-2.5 rounded-btn bg-primary text-white text-sm font-bold shadow-btn-primary"
            >
              Tải miễn phí
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Mở menu"
            className="md:hidden w-10 h-10 rounded-xl border border-primary-border bg-primary-soft/60 text-primary flex items-center justify-center"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="md:hidden bg-white border-b border-line shadow-lg px-4 py-4 flex flex-col gap-2"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-4 py-2.5 rounded-xl font-semibold text-ink hover:bg-primary-soft hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-line flex flex-col gap-2">
              <Link
                href="/terms"
                onClick={() => setOpen(false)}
                className="px-4 py-2 text-sm text-muted hover:text-primary"
              >
                Điều khoản dịch vụ
              </Link>
              <Link
                href="/privacy"
                onClick={() => setOpen(false)}
                className="px-4 py-2 text-sm text-muted hover:text-primary"
              >
                Chính sách quyền riêng tư
              </Link>
              <Link
                href="/#tai-ung-dung"
                onClick={() => setOpen(false)}
                className="tactile-btn mt-1 text-center px-5 py-3 rounded-btn bg-primary text-white font-bold shadow-btn-primary"
              >
                Tải miễn phí
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
