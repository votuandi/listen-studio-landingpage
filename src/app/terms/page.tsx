import type { Metadata } from "next";
import Link from "next/link";
import { FileText } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Điều khoản dịch vụ",
  description:
    "Điều khoản dịch vụ chính thức của ứng dụng Listening Studio (iOS & Android).",
};

export default function TermsPage() {
  return (
    <div>
      <section className="bg-section-purple pt-14 pb-12 border-b border-line">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-primary-border text-primary text-xs font-bold uppercase tracking-wider">
            <FileText className="w-4 h-4" />
            Pháp lý
          </div>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-ink">
            Điều khoản dịch vụ
          </h1>
          <p className="text-sm font-medium text-muted">
            Cập nhật ngày 29/12/2026
          </p>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8 text-[15px] leading-7 text-ink">
        <p className="bg-surfaceSubtle border-2 border-primary-border rounded-card p-5 text-sm text-muted leading-relaxed">
          Khi tải xuống, cài đặt hoặc sử dụng ứng dụng{" "}
          <strong className="text-ink">Listening Studio</strong>, bạn xác nhận
          đã đọc, hiểu và đồng ý tuân thủ các Điều khoản dịch vụ dưới đây. Các
          điều khoản này được xây dựng và điều chỉnh theo pháp luật nước Cộng
          hoà Xã hội Chủ nghĩa Việt Nam hiện hành.
        </p>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-2xl text-ink">
            1. Giới thiệu dịch vụ và phạm vi áp dụng
          </h2>
          <p className="text-muted">
            Listening Studio là ứng dụng di động trên nền tảng Android và iOS hỗ
            trợ giáo viên và người học tiếng Anh soạn thảo đoạn văn, hội thoại,
            chuyển văn bản thành giọng nói (TTS) trực tiếp trên thiết bị, tuỳ
            chỉnh nhịp đọc và xuất tệp âm thanh cùng bản ghi lời thoại
            (transcript).
          </p>
          <p className="text-muted">
            Ứng dụng hoạt động theo nguyên tắc xử lý trực tiếp trên thiết bị,
            không yêu cầu đăng ký tài khoản, không lưu trữ nội dung bài nghe
            trên máy chủ đám mây. Việc chấp nhận điều khoản này được xem là giao
            dịch điện tử hợp lệ theo Luật Giao dịch điện tử năm 2023 và Bộ luật
            Dân sự năm 2015.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-2xl text-ink">
            2. Quyền sở hữu trí tuệ và nội dung người dùng
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-muted">
            <li>
              Bạn giữ toàn bộ quyền sở hữu và quyền sử dụng hợp pháp đối với văn
              bản bạn nhập vào cũng như các tệp bài nghe, bản ghi lời thoại do
              bạn tạo ra từ ứng dụng. Chúng tôi không yêu cầu bất kỳ quyền sở
              hữu nào đối với nội dung của bạn.
            </li>
            <li>
              Bạn tự chịu trách nhiệm pháp lý về tính hợp pháp và quyền sở hữu
              trí tuệ đối với tài liệu, đoạn văn, hội thoại và đề thi đưa vào
              ứng dụng theo quy định của Luật Sở hữu trí tuệ Việt Nam (sửa đổi,
              bổ sung năm 2022). Ứng dụng không thay bạn kiểm tra bản quyền tài
              liệu đầu vào.
            </li>
            <li>
              Giọng đọc trong ứng dụng là giọng tổng hợp (AI/TTS). Nghiêm cấm
              việc sử dụng bài nghe tạo từ ứng dụng để giả mạo lời nói của cá
              nhân có thật, lừa đảo, phát tán thông tin sai sự thật hoặc thực
              hiện hành vi vi phạm Luật An ninh mạng năm 2018 và các quy định
              pháp luật liên quan.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-2xl text-ink">
            3. Gói Miễn phí, Gói Pro và Mã ưu đãi (Redeem)
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-muted">
            <li>
              Gói Miễn phí cho phép bạn tạo tối đa 10 bài nghe trên thiết bị và
              sử dụng gói giọng đọc Cơ bản (gói Nhẹ).
            </li>
            <li>
              Gói Pro mở khoá tính năng tạo bài nghe không giới hạn và tải gói
              giọng đọc Chuẩn (Anh–Mỹ) trên cả nền tảng Android và iOS với gói
              thuê bao hằng năm mức giá 99.000 VNĐ/năm (hoặc mức giá quy đổi
              hiển thị tại thời điểm thanh toán trên Google Play / App Store).
            </li>
            <li>
              Toàn bộ giao dịch thanh toán, gia hạn, huỷ gói, xuất hoá đơn và
              yêu cầu hoàn tiền đối với gói Pro được thực hiện thông qua Apple
              App Store (trên iOS) hoặc Google Play (trên Android) theo chính
              sách của từng kho ứng dụng và quyền lợi của người tiêu dùng theo
              Luật Bảo vệ quyền lợi người tiêu dùng năm 2023.
            </li>
            <li>
              Bạn có thể sử dụng chức năng Khôi phục giao dịch trên cùng tài
              khoản App Store hoặc Google Play đã đăng ký.
            </li>
            <li>
              Mã ưu đãi / mã quà tặng (Redeem) do nhà phát triển phát hành chỉ
              dùng để kích hoạt quyền sử dụng gói Pro hợp pháp trong ứng dụng,
              không có giá trị quy đổi thành tiền mặt và không được mua bán trái
              phép.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-2xl text-ink">
            4. Quyền riêng tư và bảo vệ dữ liệu cá nhân
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-muted">
            <li>
              Mọi dữ liệu bài nghe, danh sách nhân vật, từ điển phát âm và tệp
              âm thanh chỉ được lưu cục bộ trên thiết bị của bạn. Ứng dụng không
              thu thập, không gửi nội dung bài nghe ra ngoài máy và không chia
              sẻ dữ liệu cá nhân cho bên thứ ba, tuân thủ Nghị định
              13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân.
            </li>
            <li>
              Kết nối mạng chỉ được dùng khi bạn chủ động tải gói giọng đọc hoặc
              thực hiện giao dịch mua / khôi phục gói Pro qua kho ứng dụng.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-2xl text-ink">
            5. Trách nhiệm kiểm tra nội dung và giới hạn trách nhiệm
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-muted">
            <li>
              Giọng đọc tổng hợp có thể phát âm chưa chính xác một số từ chuyên
              ngành, tên riêng, chữ số hoặc ngắt nghỉ chưa tự nhiên. Bạn có
              trách nhiệm nghe kiểm tra toàn bộ bài nghe trước khi sử dụng trong
              giảng dạy, kiểm tra hoặc thi cử.
            </li>
            <li>
              Ứng dụng được cung cấp theo nguyên trạng (&quot;như hiện có&quot;).
              Trong phạm vi tối đa mà pháp luật Việt Nam cho phép, nhà phát
              triển không chịu trách nhiệm đối với các thiệt hại gián tiếp phát
              sinh từ lỗi phát âm, lỗi thiết bị hoặc mất dữ liệu cục bộ do gỡ
              cài đặt, hỏng máy. Hãy chủ động xuất và sao lưu các bài nghe quan
              trọng.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-2xl text-ink">
            6. Phần mềm mã nguồn mở
          </h2>
          <p className="text-muted">
            Ứng dụng sử dụng một số thành phần và mô hình mã nguồn mở (như
            Kokoro-82M, Kitten TTS, sherpa-onnx theo giấy phép Apache-2.0). Mỗi
            thành phần tuân theo giấy phép riêng được liệt kê tại mục Giấy phép
            mã nguồn mở trong ứng dụng.
          </p>
          <p className="text-muted">
            Bản Android sử dụng thư viện LAME để xuất MP3 theo giấy phép
            LGPL-2.0. Bạn có quyền chỉnh sửa LAME cho mục đích cá nhân theo điều
            khoản LGPL. Mã nguồn LAME và hướng dẫn biên dịch:{" "}
            <a
              href={siteConfig.lameSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold underline break-all"
            >
              {siteConfig.lameSourceUrl}
            </a>
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-2xl text-ink">
            7. Giải quyết tranh chấp và thay đổi điều khoản
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-muted">
            <li>
              Mọi khiếu nại, tranh chấp phát sinh liên quan đến việc sử dụng ứng
              dụng sẽ được ưu tiên giải quyết thông qua thương lượng, hoà giải
              trên tinh thần thiện chí. Trường hợp không đạt được thoả thuận,
              tranh chấp sẽ được giải quyết theo quy định của pháp luật nước
              Cộng hoà Xã hội Chủ nghĩa Việt Nam.
            </li>
            <li>
              Điều khoản dịch vụ có thể được cập nhật để phù hợp với tính năng
              mới hoặc quy định pháp luật hiện hành. Phiên bản cập nhật sẽ đi
              kèm bản cập nhật ứng dụng và có hiệu lực kể từ ngày công bố trong
              ứng dụng.
            </li>
          </ul>
        </section>

        <div className="pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
          <Link href="/privacy" className="text-primary font-semibold hover:underline">
            ← Xem Chính sách quyền riêng tư
          </Link>
          <Link href="/support" className="text-primary font-semibold hover:underline">
            Liên hệ hỗ trợ →
          </Link>
        </div>
      </article>
    </div>
  );
}
