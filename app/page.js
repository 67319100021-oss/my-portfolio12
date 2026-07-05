"use client";

import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import About from "../Components/About";
import Skills from "../Components/Skills";
import Projects from "../Components/Projects";

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 antialiased font-sans">
      {/* แทบข้างบน มีโลโก้วิทยาลัย */}
      <Navbar />

      {/* 1. Hero Section พร้อมภาพพื้นหลัง ppt.jpg */}
      <Hero />

      {/* 2. ส่วนข่าวเด่นประจำวิทยาลัย (ข้อมูลจำลองตามข้อกำหนด Frontend) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold tracking-wider text-blue-600 uppercase">อัปเดตล่าสุด</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 font-display">ข่าวประชาสัมพันธ์</h2>
          <div className="h-1 w-20 bg-blue-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Grid แสดงการ์ดข่าว */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockNews.map((news) => (
            <div key={news.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col group">

              {/* ส่วนแสดงรูปภาพข่าวสาร */}
              <div className="relative overflow-hidden aspect-video bg-slate-200">
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 text-xs font-medium bg-blue-600 text-white rounded-full shadow-sm">
                    {news.category}
                  </span>
                </div>

                {/* 🎯 แก้ไขตรงนี้: เปลี่ยนจากกล่องสีเทาเป็นแท็ก img เพื่อดึงรูปมาแสดงผลจริง */}
                <img
                  src={news.imageUrl}
                  alt={news.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    // ตัวป้องกันเว็บพัง: หากในโฟลเดอร์ public ยังไม่มีไฟล์รูปภาพนั้นๆ จะดึงภาพ placeholder สวยๆ จาก Unsplash มาแสดงแทนชั่วคราว
                    e.target.src = "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&q=80";
                  }}
                />
              </div>

              {/* ส่วนเนื้อหาข่าวสาร */}
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-xs text-slate-400 font-medium mb-2">{news.date}</span>
                <h3 className="text-lg font-bold text-slate-800 line-clamp-2 group-hover:text-blue-600 transition-colors mb-3">
                  {news.title}
                </h3>
                <p className="text-sm text-slate-500 line-clamp-3 mb-4 flex-grow">
                  {news.content}
                </p>
                <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors inline-flex items-center gap-1 mt-auto">
                  อ่านรายละเอียดเพิ่มเติม →
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 3. ทางลัดระบบสารสนเทศ (เมนูไอคอนตามโจทย์) */}
      <Skills />

      {/* 4. ผลงานและนวัตกรรมเด่น */}
      <Projects />

      {/* 5. About Section (เกี่ยวกับวิทยาลัย) */}
      <About />
    </main>
  );
}

// ข้อมูลจำลองสำหรับทดสอบการแสดงผล (เฟสถัดไปจะเปลี่ยนไปดึงจาก Supabase)
const mockNews = [
  {
    id: 1,
    title: "เปิดรับสมัครนักศึกษาใหม่ ประจำปีการศึกษา 2569 รอบโควตาพิเศษ",
    content: "วิทยาลัยพณิชยการธนบุรี เปิดรับสมัครนักศึกษาใหม่ระดับ ปวช. และ ปวส. ผู้ที่สนใจสามารถยื่นเอกสารได้ตั้งแต่วันนี้เป็นต้นไป...",
    category: "ประชาสัมพันธ์",
    date: "5 กรกฎาคม 2026",
    imageUrl: "/GGPS1.jpg",
  },
  {
    id: 2,
    title: "ประกาศจัดซื้อจัดจ้าง ครุภัณฑ์คอมพิวเตอร์เพื่อการศึกษาจำนวน 40 ชุด",
    content: "วิทยาลัยมีความประสงค์จะประกวดราคาอิเล็กทรอนิกส์ จัดซื้อครุภัณฑ์ห้องปฏิบัติการคอมพิวเตอร์ประจำคณะบริหารธุรกิจ...",
    category: "จัดซื้อจัดจ้าง",
    date: "3 กรกฎาคม 2026",
    imageUrl: "/CCPU1.jpg",
  },
  {
    id: 3,
    title: "ยินดีกับนักศึกษาแผนกการบัญชี คว้ารางวัลชนะเลิศการประกวดทักษะวิชาชีพ",
    content: "ภาพบรรยากาศการแข่งขันและร่วมแสดงความยินดีกับตัวแทนนักศึกษา ที่ได้รับรางวัลชนะเลิศระดับจังหวัดประจำปีนี้...",
    category: "กิจกรรม",
    date: "1 กรกฎาคม 2026",
    imageUrl: "/KKTV.jpg",
  },
];