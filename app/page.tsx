"use client"; // <--- Dòng này bắt buộc để dùng bộ đếm giờ

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

// KHAI BÁO DANH SÁCH ẢNH (Bạn nhớ sửa tên file cho đúng với ảnh trong máy bạn)
const backgroundImages = [
  "/photo1.jpg",
  "/photo2.jpg",
  "/photo3.jpg",
  "/photo4.jpg"
];

export default function Intro() {
  // Biến lưu vị trí ảnh hiện tại (0, 1, 2,...)
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Hiệu ứng tự động chuyển ảnh sau 3 giây
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentImageIndex((prevIndex) => {
        // Nếu là ảnh cuối thì quay về 0, không thì tăng lên 1
        return prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1;
      });
    }, 3000); // 3000ms = 3 giây

    return () => clearInterval(intervalId); // Dọn dẹp khi tắt trang
  }, []);

  return (
    <main className="relative w-full h-screen overflow-hidden bg-black text-white">
      
      {/* 1. ẢNH NỀN TỰ ĐỘNG ĐỔI */}
      <div className="absolute inset-0 z-0 bg-black">
        {backgroundImages.map((imgSrc, index) => (
          <Image 
            key={index}
            src={imgSrc} 
            alt={`Intro Background ${index}`}
            fill
            // Logic: Ảnh nào đang được chọn thì hiện (opacity-60), còn lại ẩn (opacity-0)
            className={`object-cover transition-opacity duration-1000 ease-in-out ${
              index === currentImageIndex ? "opacity-60 z-10" : "opacity-0 z-0"
            }`}
            priority={index === 0}
          />
        ))}
      </div>

      {/* 2. NỘI DUNG CHÍNH */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        
        <h1 className="text-5xl md:text-8xl font-thin tracking-[0.2em] uppercase mb-4">
          Atelier Niia
        </h1>
        <p className="text-xs md:text-sm tracking-[0.3em] font-light uppercase mb-16 opacity-80">
          Est. 2024 — Saigon
        </p>

        {/* 3. CÁC NÚT NHẤN (ĐÃ CẬP NHẬT THEO YÊU CẦU CỦA BẠN) */}
        <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-center">
          
          {/* Nút HOME */}
          <Link href="/home" className="group">
            <span className="text-sm tracking-widest uppercase pb-1 border-b border-transparent group-hover:border-white transition-all duration-300">
              Home
            </span>
          </Link>

          {/* Nút ABOUT US */}
          <Link href="/about" className="group">
            <span className="text-sm tracking-widest uppercase pb-1 border-b border-transparent group-hover:border-white transition-all duration-300">
              About Us
            </span>
          </Link>

          {/* Nút CONTACT US */}
          <Link href="/contact" className="group">
            <span className="text-sm tracking-widest uppercase pb-1 border-b border-transparent group-hover:border-white transition-all duration-300">
              Contact Us
            </span>
          </Link>

          {/* Nút ENTER STUDIO */}
          <Link 
            href="/home" 
            className="px-8 py-3 border border-white hover:bg-white hover:text-black transition-all duration-500 uppercase text-xs tracking-[0.2em]"
          >
            Enter Studio
          </Link>
        </div>
      </div>
    </main>
  );
}