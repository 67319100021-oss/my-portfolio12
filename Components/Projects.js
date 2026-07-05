export default function Projects() {
  // ข้อมูลจำลองผลงานวิทยาลัย
  const collegeProjects = [
    { id: 1, title: "ระบบจัดการคลังสินค้าอัจฉริยะ", dept: "แผนกวิชาคอมพิวเตอร์ธุรกิจ", award: "รางวัลรองชนะเลิศอันดับ 1 ระดับภาค" },
    { id: 2, title: "แอปพลิเคชันบัญชีครัวเรือนยุคดิจิทัล", dept: "แผนกวิชาการบัญชี", award: "รางวัลระดับเหรียญทอง" }
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-950">ผลงานและนวัตกรรมเด่น</h2>
          <p className="text-slate-500 text-sm mt-2">ความภาคภูมิใจและผลงานสร้างสรรค์ของชาวพณิชยการธนบุรี</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {collegeProjects.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">{item.dept}</span>
              <h3 className="text-lg font-bold text-slate-800 mt-3">{item.title}</h3>
              <p className="text-sm text-amber-600 font-medium mt-1">🏆 {item.award}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}