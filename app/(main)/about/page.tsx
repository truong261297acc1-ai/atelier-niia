import Image from "next/image";

export default function About() {
  return (
    <main className="min-h-screen bg-white text-black pt-10 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Tiêu đề trang */}
        <h1 className="text-4xl md:text-5xl font-light tracking-widest uppercase mb-12">
          The Atelier
        </h1>

        {/* Nội dung chia 2 cột trên máy tính */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          
          {/* Cột chữ */}
          <div className="space-y-6 text-sm md:text-base leading-relaxed text-gray-600 font-light">
            <p>
              <strong className="text-black font-medium">Atelier Niia</strong> được thành lập với niềm đam mê nghệ thuật kỹ thuật số và thiết kế tối giản. Chúng tôi không chỉ tạo ra sản phẩm, chúng tôi kể những câu chuyện thông qua hình ảnh.
            </p>
            <p>
              Lấy cảm hứng từ sự tinh tế của kiến trúc đương đại và nét phóng khoáng của thời trang, Niia mang đến giải pháp hình ảnh toàn diện cho các thương hiệu muốn khẳng định chất riêng.
            </p>
            
            <div className="pt-6">
              <h3 className="text-black font-bold uppercase tracking-widest mb-4">Services</h3>
              <ul className="list-disc list-inside space-y-2">
                <li>Art Direction</li>
                <li>Brand Identity</li>
                <li>Photography & Set Design</li>
                <li>Web & UI/UX Design</li>
              </ul>
            </div>
          </div>

          {/* Cột ảnh - Bạn nhớ thay ảnh khác nếu muốn */}
          <div className="relative aspect-[3/4] bg-gray-100">
             {/* Tạm thời dùng lại photo1.jpg, sau này bạn đổi thành ảnh chân dung hoặc studio */}
            <Image 
              src="/photo1.jpg" 
              alt="About Atelier Niia" 
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>

        </div>
      </div>
    </main>
  );
}