"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Library,
  MessagesSquare,
  Mic2,
  SlidersHorizontal,
  PlayCircle,
  Download,
} from "lucide-react";

const SCREENS = [
  {
    id: "library",
    label: "Thư viện bài nghe",
    badge: "Quản lý khoa học",
    title: "Tạo bài học, bài kiểm tra cực đa dạng",
    desc: "Sắp xếp bài nghe theo lớp, chủ đề, loại đoạn văn hay hội thoại. Mọi dữ liệu lưu gọn trên điện thoại, mở lớp là phát ngay kể cả khi không có Wi-Fi.",
    image: "/images/L01-thu-vien.png",
    icon: Library,
    accent: "bg-primary-soft text-primary border-primary-border",
  },
  {
    id: "dialogue",
    label: "Hội thoại 2–4 vai",
    badge: "Sinh động & sáng tạo",
    title: "Mỗi buổi học thêm sinh động với hội thoại đa nhân vật",
    desc: "Gán giọng đọc riêng cho từng nhân vật (Receptionist, Guest, Manager...). Đặc biệt: sửa câu nào chỉ tạo lại đúng câu đó nhờ bộ nhớ đệm thông minh theo từng câu.",
    image: "/images/E02-soan-hoi-thoai.png",
    icon: MessagesSquare,
    accent: "bg-brandOrange-soft text-brandOrange-text border-[#FFD3B5]",
  },
  {
    id: "voices",
    label: "28 giọng Anh–Mỹ",
    badge: "Chuẩn bản xứ offline",
    title: "Nâng cao kỹ năng nghe của học sinh mỗi ngày",
    desc: "Học sinh được làm quen với đa dạng chất giọng nam nữ Anh-Anh (UK) và Anh-Mỹ (US) tự nhiên. Nghe thử tức thì và gắn sao các giọng quen dùng cho đề thi.",
    image: "/images/G01-giong-doc.png",
    icon: Mic2,
    accent: "bg-brandGreen-soft text-brandGreen-text border-[#B2EBC9]",
  },
  {
    id: "exam",
    label: "Chuẩn đề thi",
    badge: "A2 · B1 · B2+",
    title: "Tuỳ chỉnh tốc độ, khoảng nghỉ và tiếng beep chuẩn thi",
    desc: "Chọn nhanh mẫu cấp độ A2 chậm, B1 chuẩn, B2+ tự nhiên. Tự động chèn thời gian đọc câu hỏi, phát lặp 2 lần và tiếng beep đầu – cuối bài đúng cấu trúc đề kiểm tra.",
    image: "/images/B04-cai-dat-bai-nghe.png",
    icon: SlidersHorizontal,
    accent: "bg-primary-soft text-primary border-primary-border",
  },
  {
    id: "player",
    label: "Trình phát & Transcript",
    badge: "Chữa bài nghe cực nhanh",
    title: "Tự động tô sáng từng câu đang đọc trên lớp",
    desc: "Giáo viên bấm trực tiếp vào bất kỳ câu nào trong transcript để phát lại cho học sinh nghe rõ. Chuyển nhanh giữa Lần 1 – Lần 2 và thay đổi tốc độ ngay lúc phát.",
    image: "/images/R02-trinh-phat.png",
    icon: PlayCircle,
    accent: "bg-brandOrange-soft text-brandOrange-text border-[#FFD3B5]",
  },
  {
    id: "export",
    label: "Xuất MP3 & PDF",
    badge: "Sẵn sàng in đề & phát loa",
    title: "Xuất MP3, M4A, WAV kèm transcript PDF tức thì",
    desc: "Lưu file MP3 tương thích loa kéo, USB, máy tính trường học hoặc chia sẻ nhanh qua Zalo, email. Kèm tuỳ chọn xuất transcript PDF có sẵn mốc thời gian.",
    image: "/images/B05-xuat-file.png",
    icon: Download,
    accent: "bg-brandGreen-soft text-brandGreen-text border-[#B2EBC9]",
  },
];

export function InteractiveShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SCREENS[activeIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Left tabs */}
      <div className="lg:col-span-6 space-y-3">
        {SCREENS.map((item, idx) => {
          const Icon = item.icon;
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`w-full text-left p-4 sm:p-5 rounded-card border-2 transition-all duration-200 ${
                isActive
                  ? "bg-white border-primary shadow-ls-card translate-x-1"
                  : "bg-white/70 border-line hover:border-primary-border hover:bg-white"
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? "bg-primary text-white shadow-btn-primary"
                      : "bg-primary-soft text-primary"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-heading font-extrabold text-lg text-ink">
                      {item.label}
                    </span>
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${item.accent}`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  {isActive && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="text-sm text-muted leading-relaxed mt-2"
                    >
                      {item.desc}
                    </motion.p>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right full phone mockup */}
      <div className="lg:col-span-6 flex justify-center">
        <div className="relative">
          <div className="absolute -inset-6 rounded-[56px] bg-gradient-to-tr from-primary/20 via-brandOrange/15 to-brandGreen/20 blur-2xl" />
          <div className="relative w-[300px] sm:w-[330px] p-3 rounded-[44px] bg-gradient-to-b from-[#2E2254] to-[#17112D] shadow-2xl ring-1 ring-white/20">
            <div className="rounded-[34px] overflow-hidden bg-white aspect-[780/1688]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
