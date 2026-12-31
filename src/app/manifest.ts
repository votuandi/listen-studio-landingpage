import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Listening Studio",
    short_name: "Listening Studio",
    description:
      "Ứng dụng dành riêng cho Giáo viên tiếng Anh. Tạo bài nghe tiếng Anh chuẩn đề thi trong 5 phút.",
    start_url: "/",
    display: "standalone",
    background_color: "#EFE8FF",
    theme_color: "#6D3FE0",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
