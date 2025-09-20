import React from "react";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      {/* กล่องเนื้อหาหลักเทาอ่อน มีเงา และหัวเรื่องตัวหนา */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <section className="bg-gray-100 rounded-md shadow-sm border border-gray-200 p-6 sm:p-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-3">
            เนื้อหาหลักของหน้าเว็บ
          </h1>
          <p className="text-gray-600">
            นี่คือส่วนเนื้อหาของหน้าเว็บที่อยู่ใต้ Navigation Bar ลองปรับขนาดหน้าจอเพื่อดูการทำงานของ Responsive
            Navbar
          </p>
        </section>
      </main>
    </div>
  );
}
