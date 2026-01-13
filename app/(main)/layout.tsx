import Link from "next/link"; 
// Không cần import "./globals.css" hay font ở đây nữa vì file layout gốc đã làm rồi

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // XÓA THẺ HTML VÀ BODY, THAY BẰNG THẺ DIV HOẶC FRAGMENT (<>...</>)
    <div className="min-h-screen flex flex-col">
      
      {/* --- THANH MENU (HEADER) --- */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo bên trái */}
          <Link href="/" className="text-xl font-bold tracking-widest uppercase">
            Atelier Niia
          </Link>

          {/* Link điều hướng bên phải */}
          <nav className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
            <Link href="/home" className="hover:text-gray-500 transition-colors">Home</Link>
            <Link href="/about" className="hover:text-gray-500 transition-colors">About Us</Link>
            <Link href="/contact" className="hover:text-gray-500 transition-colors">Contact Us</Link>
          </nav>
        </div>
      </header>

      {/* --- NỘI DUNG CHÍNH (Các trang con sẽ hiện ở đây) --- */}
      {/* Thêm flex-grow để nội dung đẩy footer xuống đáy nếu trang ngắn */}
      <div className="pt-20 flex-grow"> 
        {children}
      </div>

      {/* --- CHÂN TRANG (FOOTER) --- */}
      <footer className="bg-gray-50 py-16 mt-auto border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Cột 1: Thông tin liên hệ */}
          <div>
            <h4 className="font-bold uppercase tracking-widest mb-4">Niia Studio</h4>
            <p className="text-sm text-gray-500 leading-loose">
              123 Đường Tên Lửa, Quận Bình Tân<br/>
              TP. Hồ Chí Minh, Việt Nam<br/>
              hello@atelierniia.com<br/>
              +84 909 123 456
            </p>
          </div>

          {/* Cột 2: Mạng xã hội */}
          <div>
            <h4 className="font-bold uppercase tracking-widest mb-4">Follow Us</h4>
            <ul className="text-sm text-gray-500 space-y-2">
              <li><a href="https://instagram.com" target="_blank" className="hover:text-black">Instagram</a></li>
              <li><a href="https://tiktok.com" target="_blank" className="hover:text-black">TikTok</a></li>
              <li><a href="https://threads.net" target="_blank" className="hover:text-black">Threads</a></li>
              <li><a href="https://facebook.com" target="_blank" className="hover:text-black">Facebook</a></li>
            </ul>
          </div>

          {/* Cột 3: Bản quyền */}
          <div className="md:text-right">
            <p className="text-xs text-gray-400 mt-10">
              © 2024 Atelier Niia.<br/>All rights reserved.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}