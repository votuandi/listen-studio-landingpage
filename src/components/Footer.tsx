import Link from "next/link";
import { Mail, ShieldCheck, Headphones } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="bg-surfaceSubtle border-t border-line mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <img
                src="/images/app-icon.png"
                alt="Listening Studio"
                className="w-10 h-10 rounded-xl shadow-sm"
              />
              <span className="font-heading font-extrabold text-xl text-ink">
                Listening <span className="text-primary">Studio</span>
              </span>
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-sm">
              Ứng dụng dành riêng cho Giáo viên tiếng Anh. Soạn đoạn văn, hội
              thoại 2–4 nhân vật và tạo file nghe chuẩn đề thi chỉ trong 5 phút,
              hoạt động 100% offline.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brandGreen-soft text-brandGreen-text text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              Không tài khoản · Không quảng cáo · Bảo mật trên máy
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-heading font-bold text-base text-ink">
              Sản phẩm
            </h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <Link href="/#tinh-nang" className="hover:text-primary transition-colors">
                  Tính năng nổi bật
                </Link>
              </li>
              <li>
                <Link href="/#trai-nghiem" className="hover:text-primary transition-colors">
                  Xem giao diện app
                </Link>
              </li>
              <li>
                <Link href="/#quy-trinh" className="hover:text-primary transition-colors">
                  Quy trình 3 bước
                </Link>
              </li>
              <li>
                <Link href="/#bang-gia" className="hover:text-primary transition-colors">
                  Gói Miễn phí &amp; Pro
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="font-heading font-bold text-base text-ink">
              Hỗ trợ &amp; Pháp lý
            </h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <Link href="/support" className="hover:text-primary transition-colors inline-flex items-center gap-1.5">
                  <Headphones className="w-4 h-4 text-primary" />
                  Trung tâm hỗ trợ (App Store Support)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary transition-colors">
                  Điều khoản dịch vụ
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-primary transition-colors">
                  Chính sách quyền riêng tư
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent("[Listening Studio] Hỗ trợ & Góp ý")}`}
                  className="hover:text-primary transition-colors inline-flex items-center gap-1.5"
                >
                  <Mail className="w-4 h-4 text-brandOrange-dark" />
                  {siteConfig.supportEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <p>© {new Date().getFullYear()} Listening Studio. Dành riêng cho cộng đồng Giáo viên tiếng Anh.</p>
          <div className="flex items-center gap-4">
            <Link href="/support" className="hover:text-primary">Hỗ trợ</Link>
            <Link href="/terms" className="hover:text-primary">Điều khoản</Link>
            <Link href="/privacy" className="hover:text-primary">Quyền riêng tư</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
