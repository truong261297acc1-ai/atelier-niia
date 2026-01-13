export default function Contact() {
  return (
    <main className="min-h-screen bg-white text-black pt-10 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        <h1 className="text-4xl md:text-5xl font-light tracking-widest uppercase mb-12 text-center md:text-left">
          Contact Us
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          
          {/* CỘT 1: Thông tin text */}
          <div className="space-y-10">
            <div>
              <h3 className="font-bold uppercase tracking-widest mb-2">Visit Us</h3>
              <p className="text-gray-500 font-light">
                Chúng tôi luôn chào đón bạn ghé thăm Studio để thảo luận về những ý tưởng mới.<br/>
                Vui lòng đặt lịch hẹn trước.
              </p>
            </div>

            <div>
              <h3 className="font-bold uppercase tracking-widest mb-2">Address</h3>
              <p className="text-gray-500 font-light">
                123 Đường Tên Lửa, Quận Bình Tân<br/>
                TP. Hồ Chí Minh, Việt Nam
              </p>
            </div>

            <div>
              <h3 className="font-bold uppercase tracking-widest mb-2">Get in touch</h3>
              <p className="text-gray-500 font-light">
                Email: hello@atelierniia.com<br/>
                Hotline: +84 909 123 456
              </p>
            </div>
          </div>

          {/* CỘT 2: Google Maps (Iframe) */}
          <div className="w-full h-[400px] bg-gray-100 relative">
            {/* Mẹo: class 'grayscale contrast-125' giúp bản đồ thành đen trắng nhìn rất ngầu.
               Bạn hãy thay đường link trong src="..." bằng link bản đồ địa chỉ thật của bạn nhé.
            */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6437.41274405939!2d105.95943425516565!3d10.25154261889421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310a830012a2c3c5%3A0xac43ca7b63baf9fd!2zQ2Fmw6kgTMOqIFZ5IDI!5e1!3m2!1svi!2s!4v1768285953228!5m2!1svi!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale contrast-125 invert-[0.1]" 
            ></iframe>

            
          </div>

        </div>
      </div>
    </main>
  );
}