import React from "react";
import ProductCard from "./components/ProductCard";

const products = [
  {
    id: 1,
    title: "Huawei MateStation X",
    description:
      "Huawei เผยโฉม MateStation X คอมพิวเตอร์ในรูปแบบ All in One Desktop PC ที่มีหน้าจอใหญ่พร้อมกับขุมพลังที่เรียกได้ว่าแรงใช้ได้",
    price: 3333,
    imageUrl:
      "https://s.isanook.com/hi/0/ud/309/1546345/mate_s.jpg?ip/crop/w670h402/q80/jpg",
  },
  {
    id: 2,
    title: "iphone 17 pro max",
    description:
      "ออกแบบมาเพื่อประสิทธิภาพขั้นสูงสุดโดยเฉพาะ พร้อมจอภาพ ProMotion 120Hz มอบประสบการณ์การมองเห็นระดับโปรที่เหนือชั้น",
    price: 79.5,
    imageUrl:
      "https://deal.true.th/apple/assets-iphone-17/images/iphone-17-pro-max.png",
  },
  {
    id: 3,
    title: "Keyboard",
    description:
      "77 Keys Anti-Ghosting, Hot Swappable Red Switch & Ergonomic Design, Rainbow LED Backlit Mechanical Keyboard for PC, Laptop, Gaming, Office",
    price: 33.33,
    imageUrl:
      "https://m.media-amazon.com/images/I/61Q6xbz4cHL._UF894,1000_QL80_.jpg",
  },
];

export default function App() {
  const handleAdd = (title: string) => alert(`เพิ่ม ${title} ลงตะกร้าแล้ว`);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* กล่องคอนเทนต์ให้เหมือนภาพ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* กล่องพื้นเทาอ่อนรอบๆ เหมือนภาพซ้าย */}
        <div className="bg-gray-100 rounded-xl p-6 sm:p-8">
          {/* หัวข้อ */}
          <h1 className="text-2xl sm:text-3xl font-extrabold text-center text-gray-800 mb-6">
            รายการสินค้าของเรา
          </h1>

          {/* กริด Responsive: 1คอลฯ มือถือ → 2คอลฯ sm → 3คอลฯ md+ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard
                key={p.id}
                imageUrl={p.imageUrl}
                title={p.title}
                description={p.description}
                price={p.price}
                onAddToCart={() => handleAdd(p.title)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
