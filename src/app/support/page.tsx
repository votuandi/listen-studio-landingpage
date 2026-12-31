"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  HelpCircle,
  ChevronDown,
  Headphones,
  RefreshCw,
  Volume2,
  FileAudio,
  Send,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const FAQS = [
  {
    q: "Ứng dụng có cần kết nối Internet khi tạo bài nghe không?",
    a: "Không. Bạn chỉ cần mạng một lần duy nhất để tải gói giọng đọc (gói Cơ bản / Nhẹ cho bản Miễn phí, hoặc gói Chuẩn Anh–Mỹ cho Gói Pro). Sau khi tải xong, toàn bộ việc soạn thảo, tạo âm thanh, nghe phát và xuất MP3/PDF đều hoạt động 100% offline ngay trên điện thoại.",
  },
  {
    q: "Làm thế nào để sửa cách đọc tên riêng, từ viết tắt hoặc chữ số?",
    a: "Trong mục Cài đặt → Từ điển phát âm, bạn có thể thêm quy tắc đọc riêng cho từng từ (ví dụ: IELTS, Mr., tên riêng tiếng Việt) hoặc dùng thẻ đọc trực tiếp trong trình soạn thảo. Khi sửa một câu, app chỉ cần tạo lại đúng câu đó.",
  },
  {
    q: "Tôi đã đăng ký Gói Pro (99.000 VNĐ/năm) nhưng đổi điện thoại mới thì khôi phục bằng cách nào?",
    a: "Bạn chỉ cần đăng nhập đúng tài khoản Apple ID (trên iOS) hoặc Google Play (trên Android) đang có gói Pro còn hiệu lực, sau đó vào Cài đặt → Gói Pro → bấm 'Khôi phục giao dịch'. Gói Pro sẽ được kích hoạt lại ngay mà không bị tính phí lại.",
  },
  {
    q: "File MP3 xuất ra có phát được trên loa kéo hoặc USB trường học không?",
    a: "Có. Listening Studio xuất file MP3 tiêu chuẩn (tương thích loa kéo, USB, máy tính, bảng tương tác), M4A dung lượng nhẹ để gửi Zalo, và WAV chất lượng gốc. Bạn còn có thể chọn xuất kèm bản transcript PDF có hoặc không có mốc thời gian.",
  },
  {
    q: "Nội dung đề thi của tôi có bị gửi lên máy chủ bên ngoài không?",
    a: "Tuyệt đối không. Toàn bộ nội dung bài nghe, hội thoại và file âm thanh chỉ lưu cục bộ trên máy của bạn. App không có tài khoản đăng nhập và không thu thập nội dung bài giảng.",
  },
];

const QUICK_GUIDES = [
  {
    icon: Volume2,
    title: "Tải gói giọng đọc offline",
    desc: "Vào Cài đặt → Gói giọng đọc để tải gói Cơ bản (Nhẹ) miễn phí hoặc gói Chuẩn (Anh–Mỹ) dành cho Gói Pro.",
    tone: "bg-primary-soft text-primary",
  },
  {
    icon: RefreshCw,
    title: "Khôi phục Gói Pro",
    desc: "Vào Cài đặt → Gói Pro → chọn Khôi phục giao dịch bằng đúng tài khoản App Store / Google Play đã mua.",
    tone: "bg-brandOrange-soft text-brandOrange-dark",
  },
  {
    icon: FileAudio,
    title: "Xuất âm thanh & PDF",
    desc: "Ở màn hình Trình phát, bấm Xuất file để chọn định dạng MP3 / M4A / WAV và bật tuỳ chọn kèm transcript PDF.",
    tone: "bg-brandGreen-soft text-brandGreen-text",
  },
];

export default function SupportPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [topic, setTopic] = useState("Báo lỗi ứng dụng");
  const [device, setDevice] = useState("iPhone / iPad (iOS)");
  const [message, setMessage] = useState("");

  const handleComposeEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[Listening Studio Support] ${topic} (${device})`;
    const body = `Thiết bị: ${device}\nChủ đề: ${topic}\n\nNội dung chi tiết:\n${message || "(Vui lòng mô tả vấn đề bạn gặp phải)"}\n`;
    window.location.href = `mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-section-purple pt-14 pb-16 border-b border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-primary-border text-primary text-xs font-bold uppercase tracking-wider">
            <Headphones className="w-4 h-4" />
            App Support Center
          </div>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-ink">
            Trung tâm hỗ trợ <span className="text-primary">Listening Studio</span>
          </h1>
          <p className="text-base sm:text-lg text-muted max-w-2xl mx-auto">
            Cần trợ giúp cài đặt gói giọng đọc, khôi phục Gói Pro hay góp ý
            tính năng mới cho lớp học? Chúng tôi luôn sẵn sàng hỗ trợ thầy cô.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent("[Listening Studio] Yêu cầu hỗ trợ")}`}
              className="tactile-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-btn bg-primary text-white font-bold shadow-btn-primary"
            >
              <Mail className="w-5 h-5" />
              Gửi email: {siteConfig.supportEmail}
            </a>
          </div>
          <p className="text-xs text-muted">
            Thời gian phản hồi thông thường: trong vòng 24–48 giờ làm việc.
          </p>
        </div>
      </section>

      {/* Quick Guides */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink text-center mb-10">
          Hướng dẫn nhanh các thao tác thường dùng
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {QUICK_GUIDES.map((g) => {
            const Icon = g.icon;
            return (
              <div
                key={g.title}
                className="bg-white rounded-card border-2 border-line p-6 shadow-ls-card space-y-3"
              >
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${g.tone}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-extrabold text-lg text-ink">
                  {g.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{g.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex items-center justify-center gap-2 mb-8">
          <HelpCircle className="w-6 h-6 text-primary" />
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
            Câu hỏi thường gặp
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-card border-2 border-line shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-heading font-bold text-lg text-ink hover:bg-surfaceSubtle transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-primary shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-6 pb-5 text-sm text-muted leading-relaxed border-t border-line pt-3">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Form (opens mailto) */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-12">
        <div className="bg-surfaceSubtle rounded-cardLg border-2 border-primary-border p-6 sm:p-8 shadow-ls-card">
          <h2 className="font-heading font-extrabold text-2xl text-ink mb-2">
            Gửi yêu cầu hỗ trợ hoặc góp ý
          </h2>
          <p className="text-sm text-muted mb-6">
            Điền nhanh thông tin bên dưới, hệ thống sẽ mở sẵn ứng dụng email của
            bạn (không lưu dữ liệu trên máy chủ trung gian).
          </p>

          <form onSubmit={handleComposeEmail} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                  Chủ đề
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border-2 border-line bg-white px-4 py-3 text-sm font-medium text-ink focus:outline-none focus:border-primary"
                >
                  <option>Báo lỗi ứng dụng</option>
                  <option>Hỗ trợ Gói Pro / Khôi phục giao dịch</option>
                  <option>Góp ý tính năng mới</option>
                  <option>Câu hỏi về giọng đọc / phát âm</option>
                  <option>Khác</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                  Thiết bị đang dùng
                </label>
                <select
                  value={device}
                  onChange={(e) => setDevice(e.target.value)}
                  className="w-full rounded-xl border-2 border-line bg-white px-4 py-3 text-sm font-medium text-ink focus:outline-none focus:border-primary"
                >
                  <option>iPhone / iPad (iOS)</option>
                  <option>Điện thoại / Máy tính bảng Android</option>
                  <option>Cả iOS và Android</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                Nội dung chi tiết
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Mô tả ngắn gọn tình huống bạn gặp phải hoặc tính năng bạn mong muốn..."
                className="w-full rounded-xl border-2 border-line bg-white px-4 py-3 text-sm text-ink focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <div className="inline-flex items-center gap-1.5 text-xs text-muted">
                <ShieldCheck className="w-4 h-4 text-brandGreen" />
                Không cần đính kèm nội dung đề thi riêng tư.
              </div>
              <button
                type="submit"
                className="tactile-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-btn bg-brandOrange text-brandOrange-on font-bold text-sm shadow-btn-orange"
              >
                <Send className="w-4 h-4" />
                Mở ứng dụng Email để gửi
              </button>
            </div>
          </form>
        </div>

        <div className="mt-8 text-center text-sm text-muted">
          Xem thêm:{" "}
          <Link href="/terms" className="text-primary font-semibold hover:underline">
            Điều khoản dịch vụ
          </Link>{" "}
          ·{" "}
          <Link href="/privacy" className="text-primary font-semibold hover:underline">
            Chính sách quyền riêng tư
          </Link>
        </div>
      </section>
    </div>
  );
}
