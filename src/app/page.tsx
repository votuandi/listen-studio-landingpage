"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  Clock,
  WifiOff,
  Mic2,
  FileAudio,
  BookOpenCheck,
  Users,
  CheckCircle2,
  ArrowRight,
  Headphones,
  ShieldCheck,
  Wand2,
} from "lucide-react";
import { AudioWave } from "@/components/AudioWave";
import { InteractiveShowcase } from "@/components/InteractiveShowcase";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const FEATURES = [
  {
    icon: Clock,
    title: "Tạo bài nghe trong 5 phút",
    desc: "Gõ trực tiếp hoặc nhập từ file .docx, .xlsx, .csv có sẵn. Không cần thuê phòng thu hay tìm kiếm audio chắp vá.",
    tone: "bg-primary-soft text-primary",
  },
  {
    icon: Users,
    title: "Buổi học sinh động & sáng tạo",
    desc: "Xây dựng hội thoại 2–4 nhân vật thực tế với màu sắc phân vai rõ ràng, giúp học sinh hào hứng hơn trong từng tiết học.",
    tone: "bg-brandOrange-soft text-brandOrange-dark",
  },
  {
    icon: Mic2,
    title: "Nâng cao kỹ năng nghe chuẩn xác",
    desc: "28 giọng bản xứ Anh–Anh và Anh–Mỹ tự nhiên, đa dạng giới tính và ngữ điệu để học sinh luyện phản xạ nghe thực tế.",
    tone: "bg-brandGreen-soft text-brandGreen-text",
  },
  {
    icon: BookOpenCheck,
    title: "Bài học & bài kiểm tra cực đa dạng",
    desc: "Tuỳ chỉnh tốc độ A2–B2+, khoảng nghỉ giữa câu và lượt, số lần phát lặp lại, thời gian đọc đề và tiếng beep đầu – cuối bài.",
    tone: "bg-primary-soft text-primary",
  },
  {
    icon: WifiOff,
    title: "100% Offline & Bảo mật đề thi",
    desc: "Mọi công đoạn tổng hợp giọng nói chạy ngay trên điện thoại. Không cần Internet, không gửi nội dung đề thi ra ngoài máy.",
    tone: "bg-brandOrange-soft text-brandOrange-dark",
  },
  {
    icon: FileAudio,
    title: "Xuất MP3, M4A, WAV & PDF",
    desc: "Xuất file MP3 phát mượt trên loa kéo, USB, máy tính lớp học; đính kèm bản transcript PDF có mốc thời gian để in phiếu bài tập.",
    tone: "bg-brandGreen-soft text-brandGreen-text",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Soạn hoặc nhập kịch bản",
    desc: "Nhập đoạn văn hoặc hội thoại 2–4 nhân vật trực tiếp trên điện thoại, hoặc import nhanh từ tệp Word/Excel sẵn có.",
    color: "bg-primary text-white shadow-btn-primary",
  },
  {
    step: "02",
    title: "Chọn giọng đọc & cấu trúc thi",
    desc: "Gán giọng Anh–Mỹ cho từng nhân vật, chỉnh tốc độ A2/B1/B2+, khoảng nghỉ, phát 2 lần và tiếng beep theo chuẩn đề kiểm tra.",
    color: "bg-brandOrange text-brandOrange-on shadow-btn-orange",
  },
  {
    step: "03",
    title: "Phát trên lớp hoặc xuất MP3/PDF",
    desc: "Phát trực tiếp với transcript tự động tô sáng từng câu, hoặc xuất file MP3 và transcript PDF chỉ với một chạm.",
    color: "bg-brandGreen text-brandGreen-on shadow-btn-green",
  },
];

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      {/* HERO SECTION */}
      <section className="bg-hero-pastel relative pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Copy */}
            <motion.div
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5 }}
              variants={fadeUp}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-primary-border shadow-sm text-primary text-xs sm:text-sm font-bold">
                <Sparkles className="w-4 h-4 text-brandOrange" />
                Ứng dụng dành riêng cho Giáo viên tiếng Anh
              </div>

              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight text-ink">
                Tạo bài nghe tiếng Anh{" "}
                <span className="text-primary">chỉ trong 5 phút</span>
              </h1>

              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
                Biến mỗi buổi học trở nên{" "}
                <strong className="text-ink">sinh động và sáng tạo hơn</strong>.
                Tạo bài học, bài kiểm tra nghe cực đa dạng với 28 giọng Anh–Mỹ
                tự nhiên, chạy <strong className="text-ink">100% offline</strong>{" "}
                để nâng cao kỹ năng nghe của học sinh mỗi ngày.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="#tai-ung-dung"
                  className="tactile-btn inline-flex items-center gap-2 px-7 py-4 rounded-btn bg-primary text-white font-bold text-base shadow-btn-primary"
                >
                  Tải miễn phí ngay
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="#trai-nghiem"
                  className="tactile-btn inline-flex items-center gap-2 px-6 py-4 rounded-btn bg-white text-ink font-bold text-base border-2 border-primary-border shadow-btn-outline"
                >
                  <Headphones className="w-5 h-5 text-primary" />
                  Xem giao diện app
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm font-medium text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brandGreen" />
                  Miễn phí 10 bài nghe đầu tiên
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brandGreen" />
                  Không cần đăng nhập
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brandGreen" />
                  Bảo mật đề thi trên máy
                </span>
              </div>
            </motion.div>

            {/* Hero Visual Composition */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-6 relative flex justify-center"
            >
              <div className="relative w-full max-w-[440px] flex justify-center">
                {/* Floating dialogue bubble A */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="hidden sm:flex items-center gap-3 absolute -left-8 top-10 z-20 bg-white rounded-2xl px-4 py-3 border border-primary-border shadow-ls-card max-w-[230px]"
                >
                  <span className="w-8 h-8 rounded-full bg-primary text-white font-heading font-extrabold flex items-center justify-center shrink-0">
                    A
                  </span>
                  <span className="text-xs font-semibold text-ink leading-snug">
                    Good morning! How can I help you?
                  </span>
                </motion.div>

                {/* Floating dialogue bubble B */}
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{
                    duration: 4.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                  className="hidden sm:flex items-center gap-3 absolute -right-6 top-36 z-20 bg-white rounded-2xl px-4 py-3 border border-[#FFD6B8] shadow-ls-card max-w-[225px]"
                >
                  <span className="w-8 h-8 rounded-full bg-brandOrange text-brandOrange-on font-heading font-extrabold flex items-center justify-center shrink-0">
                    B
                  </span>
                  <span className="text-xs font-semibold text-ink leading-snug">
                    I&apos;d like to book a room, please.
                  </span>
                </motion.div>

                {/* Full Phone Mockup */}
                <div className="relative z-10 w-[285px] sm:w-[310px] p-3 rounded-[42px] bg-gradient-to-b from-[#2E2254] to-[#17112D] shadow-2xl ring-1 ring-white/20">
                  <div className="rounded-[32px] overflow-hidden bg-white">
                    <img
                      src="/images/L01-thu-vien.png"
                      alt="Giao diện Thư viện bài nghe Listening Studio"
                      className="w-full block"
                    />
                  </div>
                </div>

                {/* Floating Waveform + Mascot Card */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 3.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.2,
                  }}
                  className="absolute -bottom-6 -left-2 sm:-left-6 z-20 bg-white rounded-card px-4 py-3 border-2 border-primary-border shadow-ls-card-lg flex items-center gap-3"
                >
                  <img
                    src="/images/mascot.png"
                    alt="Listening Studio Mascot"
                    className="w-14 h-14 object-contain scale-125"
                  />
                  <AudioWave />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-6 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-cardLg border-2 border-primary-border shadow-ls-card p-6 sm:p-8">
          {[
            { num: "5 phút", label: "Tạo xong bài nghe chuẩn thi", color: "text-primary" },
            { num: "28 giọng", label: "Anh–Anh & Anh–Mỹ tự nhiên", color: "text-brandOrange-dark" },
            { num: "100%", label: "Chạy offline, bảo mật trên máy", color: "text-brandGreen-text" },
            { num: "2–4 vai", label: "Hội thoại sinh động, sáng tạo", color: "text-ink" },
          ].map((stat) => (
            <div key={stat.label} className="text-center space-y-1">
              <div className={`font-heading font-extrabold text-3xl sm:text-4xl ${stat.color}`}>
                {stat.num}
              </div>
              <div className="text-xs sm:text-sm font-medium text-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURE GRID */}
      <section id="tinh-nang" className="py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.45 }}
            className="text-center max-w-2xl mx-auto space-y-3 mb-14"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-soft text-primary text-xs font-bold uppercase tracking-wider">
              Thiết kế cho lớp học thực tế
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-ink">
              Mọi công cụ giáo viên cần trong một ứng dụng gọn nhẹ
            </h2>
            <p className="text-muted text-base">
              Từ bài tập luyện nghe hằng ngày đến đề kiểm tra giữa kỳ, cuối kỳ
              hay luyện thi A2–B2+, Listening Studio giúp bạn chủ động 100%.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUp}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="bg-white rounded-card border-2 border-line p-6 shadow-ls-card hover:-translate-y-1 transition-transform"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${feat.tone}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-extrabold text-xl text-ink mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {feat.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE APP SHOWCASE */}
      <section id="trai-nghiem" className="bg-section-purple py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white text-primary border border-primary-border text-xs font-bold uppercase tracking-wider">
              Khám phá màn hình thực tế
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-ink">
              Trực quan, dễ dùng ngay từ lần mở đầu tiên
            </h2>
            <p className="text-muted text-base">
              Chạm vào từng tính năng bên dưới để xem giao diện thật trên điện
              thoại.
            </p>
          </div>

          <InteractiveShowcase />
        </div>
      </section>

      {/* 3-STEP WORKFLOW */}
      <section id="quy-trinh" className="py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-brandOrange-soft text-brandOrange-text text-xs font-bold uppercase tracking-wider">
              Nhanh chóng &amp; đơn giản
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-ink">
              Chỉ 3 bước có ngay bài nghe chuẩn phòng thi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white rounded-card border-2 border-line p-7 shadow-ls-card space-y-4"
              >
                <div
                  className={`w-12 h-12 rounded-2xl font-heading font-extrabold text-xl flex items-center justify-center ${item.color}`}
                >
                  {item.step}
                </div>
                <h3 className="font-heading font-extrabold text-xl text-ink">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="bang-gia" className="bg-section-green py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white text-brandGreen-text border border-[#B2EBC9] text-xs font-bold uppercase tracking-wider">
              Minh bạch · Chỉ 99.000 VNĐ/năm
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-ink">
              Dùng thử miễn phí, nâng cấp Pro chỉ 99.000đ/năm
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Free Tier */}
            <div className="bg-white rounded-cardLg border-2 border-line p-8 shadow-ls-card flex flex-col justify-between">
              <div className="space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-muted">
                    Khởi đầu miễn phí
                  </span>
                  <h3 className="font-heading font-extrabold text-2xl text-ink mt-1">
                    Gói Miễn phí
                  </h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-heading font-extrabold text-4xl text-ink">
                      0đ
                    </span>
                    <span className="text-sm text-muted">/ mãi mãi</span>
                  </div>
                </div>
                <ul className="space-y-3 text-sm text-ink">
                  {[
                    "Tạo tối đa 10 bài nghe trên thiết bị",
                    "Tải và sử dụng gói giọng đọc Cơ bản (gói Nhẹ) offline",
                    "Hội thoại 2–4 nhân vật & tuỳ chỉnh đề thi",
                    "Xuất MP3, M4A, WAV & transcript PDF",
                    "Không quảng cáo, không cần tài khoản",
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-brandGreen shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="#tai-ung-dung"
                className="tactile-btn mt-8 w-full text-center py-3.5 rounded-btn bg-primary-soft text-primary font-bold border-2 border-primary-border shadow-btn-outline"
              >
                Bắt đầu miễn phí
              </Link>
            </div>

            {/* Pro Tier */}
            <div className="bg-white rounded-cardLg border-2 border-primary p-8 shadow-ls-card-lg relative flex flex-col justify-between">
              <span className="absolute -top-3.5 right-6 px-4 py-1 rounded-full bg-brandOrange text-brandOrange-on text-xs font-extrabold shadow-sm">
                TIẾT KIỆM · CHỈ ~8.250Đ/THÁNG
              </span>
              <div className="space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    Dành cho giáo viên dạy nhiều lớp
                  </span>
                  <h3 className="font-heading font-extrabold text-2xl text-ink mt-1">
                    Gói Pro
                  </h3>
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="font-heading font-extrabold text-4xl text-primary">
                      99.000đ
                    </span>
                    <span className="text-sm text-muted">/ năm</span>
                  </div>
                </div>
                <ul className="space-y-3 text-sm text-ink">
                  {[
                    "Tạo bài nghe KHÔNG GIỚI HẠN số lượng",
                    "Mở khoá tải gói giọng đọc Chuẩn (Anh–Anh & Anh–Mỹ)",
                    "Đầy đủ tính năng trên iOS & Android, chạy 100% offline",
                    "Thanh toán & quản lý gia hạn qua App Store / Google Play",
                    "Huỷ gia hạn bất cứ lúc nào, khôi phục dễ dàng khi đổi máy",
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="#tai-ung-dung"
                className="tactile-btn mt-8 w-full text-center py-3.5 rounded-btn bg-primary text-white font-bold shadow-btn-primary"
              >
                Tải app &amp; Nâng cấp Pro
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL DOWNLOAD CTA */}
      <section id="tai-ung-dung" className="pt-20 pb-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="rounded-[32px] bg-gradient-to-br from-primary-dark via-primary to-[#8A5CF6] text-white p-8 sm:p-14 shadow-2xl relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-brandOrange/30 blur-3xl" />
            <div className="absolute -left-20 -bottom-20 w-72 h-72 rounded-full bg-brandGreen/25 blur-3xl" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="space-y-4 max-w-xl text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-bold">
                  <Wand2 className="w-4 h-4 text-[#FFD56B]" />
                  Sẵn sàng cho iOS &amp; Android
                </div>
                <h2 className="font-heading font-extrabold text-3xl sm:text-4xl leading-tight">
                  Biến ý tưởng giảng dạy thành bài nghe chuẩn trong 5 phút
                </h2>
                <p className="text-white/90 text-sm sm:text-base">
                  Tải ngay Listening Studio để trải nghiệm 10 bài nghe miễn phí
                  và khám phá kho 28 giọng bản xứ offline.
                </p>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                  <a
                    href="#tai-ung-dung"
                    className="tactile-btn inline-flex items-center gap-2.5 px-6 py-3.5 rounded-btn bg-brandOrange text-brandOrange-on font-bold shadow-btn-orange"
                  >
                    Tải trên App Store (iOS)
                  </a>
                  <a
                    href="#tai-ung-dung"
                    className="tactile-btn inline-flex items-center gap-2.5 px-6 py-3.5 rounded-btn bg-white text-ink font-bold shadow-btn-outline"
                  >
                    Tải trên Google Play (Android)
                  </a>
                </div>
                <div className="pt-2 flex items-center justify-center lg:justify-start gap-4 text-xs text-white/80">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-brandGreen" />
                    100% Offline
                  </span>
                  <Link href="/support" className="underline hover:text-white">
                    Cần hỗ trợ? Xem trung tâm hỗ trợ →
                  </Link>
                </div>
              </div>

              <div className="shrink-0">
                <motion.img
                  src="/images/mascot.png"
                  alt="Listening Studio Mascot"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-44 h-44 sm:w-52 sm:h-52 object-contain scale-125 drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
