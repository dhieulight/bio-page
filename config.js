// ============================================================
// CẤU HÌNH TRANG BIO & FILE TẢI VỀ
// Bạn có thể sửa trực tiếp file này hoặc dùng trang create.html
// để tạo nhanh rồi bấm "Tải config.js" thay thế vào đây!
// ============================================================

window.BIO_CONFIG = {
  profile: {
    name: "Tên Của Bạn",
    handle: "@username",
    verified: true,
    status: "Sẵn sàng kết nối",
    location: "Việt Nam",
    bio: "Chào mừng đến với trang cá nhân của mình ✨ Nơi tổng hợp mạng xã hội và chia sẻ tài nguyên / file tải về.",
    avatar: "",
  },

  socials: [
    { platform: "facebook", label: "Facebook", url: "https://facebook.com/username" },
    { platform: "tiktok", label: "TikTok", url: "https://tiktok.com/@username" },
    { platform: "instagram", label: "Instagram", url: "https://instagram.com/username" },
    { platform: "youtube", label: "YouTube", url: "https://youtube.com/@username" },
    { platform: "github", label: "GitHub", url: "https://github.com/username" },
  ],

  // Danh sách file cho khách vô tải / lấy file
  files: [
    {
      title: "Bộ Tài Nguyên Mẫu (Demo)",
      description: "File tổng hợp tài liệu & hướng dẫn sử dụng",
      badge: "ZIP • 12 MB",
      url: "https://drive.google.com/",
    },
    {
      title: "Hướng Dẫn Cài Đặt PDF",
      description: "Tài liệu chi tiết từng bước cho người mới",
      badge: "PDF • 2.4 MB",
      url: "https://drive.google.com/",
    },
  ],

  // Danh sách các nút link mạng xã hội / liên hệ
  links: [
    {
      title: "Facebook Cá Nhân",
      subtitle: "Kết bạn và nhắn tin với mình",
      url: "https://facebook.com/username",
      icon: "facebook",
      highlight: true,
    },
    {
      title: "Kênh TikTok",
      subtitle: "Video ngắn & nội dung mới mỗi ngày",
      url: "https://tiktok.com/@username",
      icon: "tiktok",
    },
    {
      title: "Nhắn tin qua Zalo",
      subtitle: "Liên hệ công việc nhanh",
      url: "https://zalo.me/0123456789",
      icon: "zalo",
    },
    {
      title: "Gửi Email cho mình",
      subtitle: "email@example.com",
      url: "mailto:email@example.com",
      icon: "mail",
    },
  ],
};
