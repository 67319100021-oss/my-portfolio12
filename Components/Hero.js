export default function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-white-100 via-indigo-950 to-slate-900 text-white min-h-[70vh] flex items-center justify-center overflow-hidden px-4">
      {/* ลวดลาย Background */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
      <div className="relative bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white min-h-[75vh] flex items-center justify-center overflow-hidden px-4"></div>

      {/* 🎯 เพิ่มโค้ดบรรทัดนี้เข้าไป เพื่อดึงรูปภาพ ppt.jpg มาเป็นพื้นหลัง */}
      <img
        src="/PNT.jpg"
        alt="วิทยาลัยพณิชยการธนบุรี"
        className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none mix-blend-overlay"
      />
      <div className="relative max-w-4xl mx-auto text-center z-10 space-y-6">
        <span className="px-4 py-1.5 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold uppercase tracking-wider border border-blue-500/30 inline-block backdrop-blur-sm animate-pulse">
          ยินดีต้อนรับสู่เว็บบอร์ดรูปแบบใหม่
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-none bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-blue-200">
          วิทยาลัยพณิชยการธนบุรี
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
          มุ่งมั่นพัฒนาการศึกษา ผลิตบุคลากรสายวิชาชีพที่มีคุณภาพ คู่คุณธรรม และก้าวทันเทคโนโลยีสู่สากล
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl shadow-lg shadow-blue-600/30 transition-all duration-200 transform hover:-translate-y-0.5">
            ข่าวประชาสัมพันธ์
          </button>
          <button className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-xl backdrop-blur-sm border border-white/20 transition-all duration-200 transform hover:-translate-y-0.5">
            ติดต่อเรา
          </button>
        </div>
      </div>
    </div>
  );
}