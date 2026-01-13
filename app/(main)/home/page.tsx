import Image from "next/image";

export default function Home() {
  // LƯU Ý QUAN TRỌNG: 
  // Bạn phải đảm bảo trong thư mục "public" đã có 4 file ảnh tên là: 
  // hinh1.jpg, hinh2.jpg, hinh3.jpg, hinh4.jpg
  // Nếu ảnh của bạn là đuôi .png thì sửa lại bên dưới thành .png nhé
  const projects = [
    { id: 1, name: "Summer Collection", img: "/photo1.jpg" },
    { id: 2, name: "Lookbook 2025", img: "/photo2.jpg" },
    { id: 3, name: "Minimalist Space", img: "/photo3.jpg" },
    { id: 4, name: "Noir Art", img: "/photo4.jpg" },
  ];

  return (
    <main className="min-h-screen p-8 bg-white text-black">
      {/* Phần tiêu đề to giống Taha */}
      <section className="mb-20 mt-10">
        <h1 className="text-4xl md:text-6xl font-light tracking-widest uppercase">
          Atelier Niia
        </h1>
        <p className="mt-4 text-gray-500 tracking-wide text-sm">
          Digital Art & Fashion Studio based in Vietnam.
        </p>
      </section>

      {/* Lưới hiển thị ảnh */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((item) => (
          <div key={item.id} className="group cursor-pointer">
            <div className="relative overflow-hidden aspect-[3/4] bg-gray-100 mb-4">
              
              {/* --- PHẦN QUAN TRỌNG NHẤT: THẺ IMAGE --- */}
              <Image 
                src={item.img} 
                alt={item.name}
                fill // Tự động co giãn theo khung
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              
              {/* Lớp phủ mờ màu đen khi di chuột */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
              
              {/* Dòng này để hiện tên dự án khi di chuột vào */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                 <span className="text-xl tracking-widest uppercase text-white font-medium drop-shadow-md">
                   {item.name}
                 </span>
              </div>
            </div>
            
            {/* Tên dự án bên dưới */}
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800">
              {item.name}
            </h3>
          </div>
        ))}
      </div>
    </main>
  );
}