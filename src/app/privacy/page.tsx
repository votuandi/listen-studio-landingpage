import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Chính sách quyền riêng tư",
  description:
    "Chính sách quyền riêng tư của Listening Studio — không tài khoản, không quảng cáo, xử lý 100% trên máy.",
};

export default function PrivacyPage() {
  return (
    <div>
      <section className="bg-section-green pt-14 pb-12 border-b border-line">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#B2EBC9] text-brandGreen-text text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            Quyền riêng tư
          </div>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-ink">
            Chính sách quyền riêng tư
          </h1>
          <p className="text-sm font-medium text-muted">
            Cập nhật ngày 28/12/2026
          </p>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8 text-[15px] leading-7 text-ink">
        <div className="bg-brandGreen-soft/60 border-2 border-[#B2EBC9] rounded-card p-6 space-y-2">
          <p className="font-heading font-extrabold text-lg text-brandGreen-on">
            Cam kết 3 KHÔNG của Listening Studio
          </p>
          <p className="text-sm text-brandGreen-on/80 leading-relaxed">
            Listening Studio là app soạn và tạo bài nghe chạy ngay trên máy của
            bạn. App <strong>không có tài khoản</strong>,{" "}
            <strong>không có quảng cáo</strong>, và{" "}
            <strong>không thu thập nội dung bài nghe</strong>.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-2xl text-ink">
            Những gì nằm trên máy bạn
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-muted">
            <li>
              Bài nghe, nhân vật, từ điển phát âm, cài đặt, âm thanh đã tạo và
              lịch sử xuất tệp được lưu trong bộ nhớ riêng của app.
            </li>
            <li>Tệp bạn nhập vào được đọc ngay trên máy.</li>
            <li>
              Giọng đọc của các gói đã tải chạy trên máy. Tạo bài nghe không cần
              mạng.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-2xl text-ink">
            Khi app dùng mạng
          </h2>
          <p className="text-muted">
            App chỉ dùng mạng để lấy danh sách và tải gói giọng đọc. Yêu cầu tải
            không kèm nội dung bài nghe. Như mọi lượt tải trên Internet, máy chủ
            chứa gói giọng thấy địa chỉ IP của bạn.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-2xl text-ink">
            Giọng hệ thống
          </h2>
          <p className="text-muted">
            Nếu bạn chọn giọng hệ thống, câu cần đọc được chuyển cho công cụ đọc
            văn bản có sẵn trong máy, ví dụ của Google, Samsung hoặc Apple. App
            chỉ dùng những giọng mà công cụ đó báo là chạy trên máy. Công cụ này
            là phần mềm của bên khác và theo chính sách quyền riêng tư của họ.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-2xl text-ink">
            Khi bạn chia sẻ hoặc xuất tệp
          </h2>
          <p className="text-muted">
            Tệp âm thanh và transcript chỉ đến nơi bạn chọn. Từ lúc đó, app hoặc
            dịch vụ nhận tệp áp dụng chính sách của họ.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-2xl text-ink">
            Sao lưu của máy
          </h2>
          <p className="text-muted">
            Android và iOS có thể sao lưu dữ liệu app, gồm cả nội dung bài nghe,
            vào tài khoản Google hoặc Apple của bạn, tuỳ cài đặt sao lưu của
            máy. Gói giọng đọc và âm thanh của bài nghe được loại khỏi bản sao
            lưu này. Chúng tôi không xem được các bản sao lưu đó.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-2xl text-ink">
            Gửi góp ý
          </h2>
          <p className="text-muted">
            Mục Gửi góp ý mở app email của bạn với tiêu đề có sẵn phiên bản app
            và tên model của máy. Bạn thấy và sửa được mọi thứ trước khi gửi.
            Nội dung bài nghe không được đính kèm. Khi bạn gửi, chúng tôi nhận
            được địa chỉ email của bạn và những gì bạn viết, và chỉ dùng để trả
            lời và sửa app.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-2xl text-ink">
            Báo lỗi
          </h2>
          <p className="text-muted">
            App không tự gửi báo cáo lỗi hay số liệu sử dụng. Google Play, App
            Store và hệ điều hành có thể thu thập số liệu riêng theo cài đặt của
            máy bạn.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-2xl text-ink">
            Quyền app xin
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-muted">
            <li>
              Thông báo: báo tiến độ tải gói giọng và tạo bài nghe.
            </li>
            <li>
              Bộ nhớ, chỉ trên Android 9 trở xuống: lưu tệp đã xuất vào thư mục
              Music.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-2xl text-ink">
            Xoá dữ liệu
          </h2>
          <p className="text-muted">
            Bạn xoá từng bài trong Thư viện, hoặc gỡ app để xoá dữ liệu của app
            trên máy. Tệp bạn đã lưu ra ngoài app và bản sao lưu trong tài khoản
            của bạn không bị xoá theo.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-2xl text-ink">
            Thay đổi và liên hệ
          </h2>
          <p className="text-muted">
            Khi chính sách này thay đổi, bản mới đi kèm bản cập nhật của app.
            Mọi câu hỏi, bạn gửi qua mục Gửi góp ý trong ứng dụng hoặc liên hệ
            trực tiếp qua{" "}
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="text-primary font-semibold underline"
            >
              {siteConfig.supportEmail}
            </a>{" "}
            hoặc trang{" "}
            <Link href="/support" className="text-primary font-semibold underline">
              Hỗ trợ
            </Link>
            .
          </p>
        </section>

        <div className="pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
          <Link href="/terms" className="text-primary font-semibold hover:underline">
            ← Xem Điều khoản dịch vụ
          </Link>
          <Link href="/support" className="text-primary font-semibold hover:underline">
            Trung tâm hỗ trợ →
          </Link>
        </div>
      </article>
    </div>
  );
}
