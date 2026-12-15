// ============================================================
// CẤU HÌNH TRANG BIO & CHIA SẺ FILE (KIỂU DANH MỤC)
// Chỉnh sửa trực tiếp tại đây hoặc dùng trang create.html
// ============================================================

window.BIO_CONFIG = {
  site: {
    brand: "MYBIO.STORE",
    status: "Online",
    bgImage: "", // Dán link ảnh nền nếu muốn (để trống sẽ dùng nền Aurora hiện đại)
    particles: true, // Hiệu ứng hạt rơi nhẹ
  },

  profile: {
    name: "Tên Của Bạn",
    handle: "@username",
    verified: true,
    location: "Việt Nam",
    bio: "UY TÍN - CHẤT LƯỢNG • Nơi tổng hợp liên kết mạng xã hội và chia sẻ tài nguyên / file tải về miễn phí.",
    avatar: "",
  },

  socials: [
    { platform: "facebook", label: "Facebook", url: "https://facebook.com/username" },
    { platform: "tiktok", label: "TikTok", url: "https://tiktok.com/@username" },
    { platform: "telegram", label: "Telegram", url: "https://t.me/username" },
    { platform: "youtube", label: "YouTube", url: "https://youtube.com/@username" },
    { platform: "zalo", label: "Zalo", url: "https://zalo.me/0123456789" },
  ],

  // Danh mục hiển thị trên trang chủ & trong Menu trượt bên phải
  categories: [
    {
      title: "Tài Nguyên & File Tải Về",
      items: [
        {
          type: "file",
          title: "Bộ Tài Nguyên Mẫu (Demo)",
          subtitle: "File tổng hợp tài liệu & hướng dẫn sử dụng",
          badge: "ZIP • 12 MB",
          url: "https://drive.google.com/",
        },
        {
          type: "file",
          title: "Hướng Dẫn Cài Đặt PDF",
          subtitle: "Tài liệu chi tiết từng bước cho người mới",
          badge: "PDF • 2.4 MB",
          url: "https://drive.google.com/",
        },
      ],
    },
    {
      title: "Cộng Đồng & Kênh Liên Hệ",
      items: [
        {
          type: "link",
          icon: "facebook",
          title: "Facebook Cá Nhân",
          subtitle: "Kết bạn và nhắn tin hỗ trợ trực tiếp",
          url: "https://facebook.com/username",
        },
        {
          type: "link",
          icon: "telegram",
          title: "Channel Telegram",
          subtitle: "Cập nhật file & thông báo mới nhất",
          url: "https://t.me/username",
        },
        {
          type: "link",
          icon: "zalo",
          title: "Nhắn Tin Qua Zalo",
          subtitle: "Liên hệ công việc nhanh",
          url: "https://zalo.me/0123456789",
        },
      ],
    },
  ],
};
