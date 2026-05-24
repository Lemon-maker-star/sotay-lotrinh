import React, { useState } from "react";

export default function App() {
  // Quản lý trạng thái Lớp và Môn học đang được chọn
  const [activeGrade, setActiveGrade] = useState(3); // Mặc định hiển thị Lớp 3
  const [activeSubject, setActiveSubject] = useState("Toán"); // Mặc định hiển thị môn Toán

  // Dữ liệu mẫu lộ trình theo từng lớp và môn để hiển thị động
  const dataLotrinh = {
    Toán: {
      1: [
        {
          tuan: 1,
          ten: "Làm quen với các hình",
          sgk: "Trang 6 - 10",
          trongtam: "Nhận biết hình vuông, hình tròn, hình tam giác.",
        },
        {
          tuan: 2,
          ten: "Các số đến 5",
          sgk: "Trang 11 - 15",
          trongtam: "Tập đếm, đọc và viết các số 1, 2, 3, 4, 5.",
        },
      ],
      2: [
        {
          tuan: 1,
          ten: "Ôn tập các số đến 100",
          sgk: "Trang 5 - 8",
          trongtam: "Ôn tập số hạng, tổng, số bị trừ, số trừ, hiệu.",
        },
        {
          tuan: 2,
          ten: "Phép cộng có nhớ trong phạm vi 20",
          sgk: "Trang 9 - 12",
          trongtam: "Thực hiện tính nhẩm và đặt tính phép cộng dạng 9 + 5.",
        },
      ],
      3: [
        {
          tuan: 1,
          ten: "Ôn tập và bổ sung các số đến 1000",
          sgk: "Trang 6 - 8",
          trongtam:
            "Gia sư ôn lại cách đọc, viết, cấu tạo phân tích số cho bé.",
        },
        {
          tuan: 2,
          ten: "Bảng nhân 2, Bảng chia 2. Bảng nhân 5, Bảng chia 5",
          sgk: "Trang 12 - 15",
          trongtam:
            "Học thuộc lòng bảng cửu chương 2 và 5. Rèn tính toán nhanh.",
        },
      ],
      4: [
        {
          tuan: 1,
          ten: "Ôn tập các số đến 100 000",
          sgk: "Trang 6 - 9",
          trongtam:
            "Hệ thống hóa số có 5 chữ số, giá trị của chữ số theo hàng.",
        },
        {
          tuan: 2,
          ten: "Các số có sáu chữ số",
          sgk: "Trang 10 - 14",
          trongtam: "Làm quen hàng trăm nghìn. Đọc viết số lớn.",
        },
      ],
      5: [
        {
          tuan: 1,
          ten: "Ôn tập khái niệm về phân số",
          sgk: "Trang 3 - 5",
          trongtam: "Nhắc lại tử số, mẫu số, cách đọc và viết phân số.",
        },
        {
          tuan: 2,
          ten: "Ôn tập tính chất cơ bản của phân số",
          sgk: "Trang 5 - 7",
          trongtam: "Ứng dụng rút gọn phân số và quy đồng mẫu số.",
        },
      ],
    },
    "Tiếng Việt": {
      3: [
        {
          tuan: 1,
          ten: "Đọc: Ngày khai trường",
          sgk: "Trang 10 - 12",
          trongtam:
            "Rèn đọc thành tiếng lưu loát, trả lời câu hỏi tìm hiểu bài.",
        },
        {
          tuan: 2,
          ten: "Viết: Từ chỉ sự vật. Câu kiểu Ai là gì?",
          sgk: "Trang 15 - 17",
          trongtam:
            "Phân biệt từ chỉ người, đồ vật, cây cối. Đặt câu giới thiệu.",
        },
      ],
    },
  };

  // Lấy danh sách bài học dựa trên Lớp và Môn đang chọn (nếu không có dữ liệu thì trả về mảng rỗng)
  const currentLessons =
    (dataLotrinh[activeSubject] && dataLotrinh[activeSubject][activeGrade]) ||
    [];

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-gray-800">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* KHU VỰC TIÊU ĐỀ CHÍNH */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-slate-800 tracking-wide flex items-center gap-2">
                📋 SỔ TAY LỘ TRÌNH HỌC TẬP TIỂU HỌC
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                Công cụ đồng bộ tiến độ giảng dạy giữa Gia sư & Phụ huynh
              </p>
            </div>
            <div className="bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100 text-center md:text-left">
              <span className="block font-bold text-emerald-950 text-sm">
                Chế độ xem: Người lớn
              </span>
              <span className="text-xs text-emerald-700">
                Dành cho Phụ huynh / Gia sư
              </span>
            </div>
          </div>
        </div>

        {/* THANH BẤM CHỌN KHỐI LỚP */}
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-200 flex flex-wrap gap-2 justify-center md:justify-start">
          <span className="text-sm font-bold text-gray-400 self-center px-2 hidden md:inline">
            Khối lớp:
          </span>
          {[1, 2, 3, 4, 5].map((grade) => (
            <button
              key={grade}
              onClick={() => setActiveGrade(grade)}
              className={`px-5 py-2 font-bold rounded-xl text-sm transition-all ${
                activeGrade === grade
                  ? "bg-slate-800 text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Lớp {grade}
            </button>
          ))}
        </div>

        {/* THANH BẤM CHỌN MÔN HỌC */}
        <div className="flex gap-2">
          {["Toán", "Tiếng Việt"].map((subject) => (
            <button
              key={subject}
              onClick={() => setActiveSubject(subject)}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all border ${
                activeSubject === subject
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                  : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
              }`}
            >
              Môn {subject}
            </button>
          ))}
        </div>

        {/* DANH SÁCH LỘ TRÌNH THEO TUẦN ĐỘNG */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="bg-slate-50 p-4 border-b border-gray-200">
            <h2 className="font-bold text-gray-700 flex items-center gap-2">
              <span>📌</span> Lộ trình chi tiết: Lớp {activeGrade} — Môn{" "}
              {activeSubject}
            </h2>
          </div>

          <div className="divide-y divide-gray-100">
            {currentLessons.length > 0 ? (
              currentLessons.map((item) => (
                <div
                  key={item.tuan}
                  className="p-4 md:p-6 hover:bg-slate-50/50 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-3">
                        <span className="bg-slate-200 text-slate-800 text-xs font-extrabold px-2.5 py-1 rounded-md">
                          TUẦN {item.tuan}
                        </span>
                        <h3 className="font-bold text-gray-900 text-base md:text-lg">
                          {item.ten}
                        </h3>
                      </div>
                      <p className="text-sm text-emerald-700 font-semibold flex items-center gap-1">
                        <span>📖</span> Vị trí: {item.sgk} (Bộ sách chuẩn)
                      </p>
                      <div className="bg-gray-50 border border-gray-100 p-3 rounded-xl text-sm text-gray-600">
                        <strong className="text-gray-700 block mb-0.5">
                          💡 Trọng tâm giảng dạy cho Gia sư:
                        </strong>
                        {item.trongtam}
                      </div>
                    </div>

                    {/* Ô tích hoàn thành tiến độ */}
                    <div className="flex md:flex-col items-center justify-between md:justify-start gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-gray-100">
                      <span className="text-xs text-gray-400 font-medium">
                        Trạng thái bài học
                      </span>
                      <label className="flex items-center gap-2 cursor-pointer bg-white border border-gray-200 shadow-sm px-3 py-1.5 rounded-xl hover:border-emerald-500 transition-colors">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded text-emerald-600 border-gray-300 focus:ring-emerald-500 cursor-pointer"
                        />
                        <span className="text-xs font-bold text-gray-600">
                          Đã dạy xong
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-gray-400 text-sm italic">
                Hệ thống đang cập nhật dữ liệu lộ trình Tuần học cho Lớp{" "}
                {activeGrade} môn {activeSubject}...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
