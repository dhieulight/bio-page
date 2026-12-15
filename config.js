// ============================================================
// CẤU HÌNH TRANG BIO CỦA BẠN
// Chỉ cần sửa thông tin và dán link vào bên dưới rồi lưu lại!
// ============================================================

window.BIO_CONFIG = {
  profile: {
    name: "Tên Của Bạn",
    handle: "@username",
    verified: true,
    status: "Sẵn sàng kết nối",
    location: "Việt Nam",
    bio: "Chào mừng đến với trang cá nhân của mình ✨ Nơi tổng hợp tất cả mạng xã hội và dự án.",
    // Dán link ảnh đại diện hoặc đường dẫn file (vd: "./avatar.jpg"). Để trống sẽ tự tạo avatar theo chữ cái đầu.
    avatar: "",
  },

  // Hàng icon mạng xã hội nhỏ phía dưới bio (để url: "" nếu muốn ẩn)
  socials: [
    { platform: "facebook", label: "Facebook", url: "https://facebook.com/username" },
    { platform: "tiktok", label: "TikTok", url: "https://tiktok.com/@username" },
    { platform: "instagram", label: "Instagram", url: "https://instagram.com/username" },
    { platform: "youtube", label: "YouTube", url: "https://youtube.com/@username" },
    { platform: "github", label: "GitHub", url: "https://github.com/username" },
  ],

  // Danh sách các nút link chính (thêm/bớt tùy thích)
  // icon hỗ trợ: "facebook", "tiktok", "instagram", "youtube", "github", "zalo", "telegram", "discord", "threads", "shop", "mail", "website"
  links: [
    {
      title: "Facebook Cá Nhân",
      subtitle: "Kết bạn và nhắn tin với mình",
      url: "https://facebook.com/username",
      icon: "facebook",
      highlight: true, // Nổi bật nút này
    },
    {
      title: "Kênh TikTok",
      subtitle: "Video ngắn & nội dung mới mỗi ngày",
      url: "https://tiktok.com/@username",
      icon: "tiktok",
    },
    {
      title: "Instagram",
      subtitle: "@username • Ảnh & Story",
      url: "https://instagram.com/username",
      icon: "instagram",
    },
    {
      title: "Nhắn tin qua Zalo",
      subtitle: "Liên hệ công việc nhanh",
      url: "https://zalo.me/0123456789",
      icon: "zalo",
    },
    {
      title: "YouTube Channel",
      subtitle: "Xem video mới nhất của mình",
      url: "https://youtube.com/@username",
      icon: "youtube",
    },
    {
      title: "Website / Portfolio",
      subtitle: "Các dự án đã thực hiện",
      url: "https://example.com",
      icon: "website",
    },
    {
      title: "Gửi Email cho mình",
      subtitle: "email@example.com",
      url: "mailto:email@example.com",
      icon: "mail",
    },
  ],
};
