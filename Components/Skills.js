export default function Skills() {
  // เปลี่ยนจากสกิลส่วนตัว เป็นระบบสารสนเทศตามโจทย์ (GRID ทางลัดระบบ)
  const systemLinks = [
    { id: 1, name: "ระบบ ศธ.02", desc: "ระบบทะเบียนและวัดผลออนไลน์", icon: "📑" },
    { id: 2, name: "ระบบ RMS", desc: "ระบบบริหารจัดการสถานศึกษา", icon: "💻" },
    { id: 3, name: "ห้องสมุดออนไลน์", desc: "สืบค้นหนังสือและ E-Book", icon: "📚" },
    { id: 4, name: "ระบบเรียนออนไลน์", desc: "LMS และบทเรียนอิเล็กทรอนิกส์", icon: "🌐" }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-950">ทางลัดระบบสารสนเทศ</h2>
          <p className="text-slate-500 text-sm mt-2">เข้าใช้งานระบบงานต่าง ๆ ของวิทยาลัยได้อย่างรวดเร็ว</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {systemLinks.map((sys) => (
            <div key={sys.id} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center hover:bg-blue-50 hover:border-blue-200 transition-all cursor-pointer group">
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{sys.icon}</div>
              <h3 className="font-bold text-slate-800 text-base">{sys.name}</h3>
              <p className="text-xs text-slate-500 mt-1">{sys.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}