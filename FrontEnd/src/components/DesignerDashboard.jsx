import React, { useState, useEffect } from "react";
import Footer from "../components/Footer/Footer";

const DesignerDashboard = () => {
  const [requests, setRequests] = useState([]);
  const [visibleDetails, setVisibleDetails] = useState({});
  const [fileUploads, setFileUploads] = useState({});
  const [statusUpdates, setStatusUpdates] = useState({});
  const [descriptions, setDescriptions] = useState({});
  const [notes, setNotes] = useState({});

  const statusMap = {
    New: "قيد التنفيذ",
    WaitingForClient: "بانتظار مراجعة العميل",
    Completed: "مكتمل",
  };

  const reverseStatusMap = {
    "قيد التنفيذ": "New",
    "بانتظار مراجعة العميل": "WaitingForClient",
    "مكتمل": "Completed",
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
const BASE_URL = import.meta.env.VITE_API_BASE_URL;
    fetch(`${BASE_URL}/api/Requests?token=${token}`)
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((item) => ({
          id: item.requestID,
          client: item.clientName,
          type: item.requestType === "new design" ? "تصميم جديد" : "تعديل تصميم",
          status: statusMap[item.status] || item.status,
          description: item.description,
          date: new Date(item.createdAt).toLocaleDateString("ar-EG"),
          files: item.clientUploadURL ? [item.clientUploadURL] : [],
        }));
        setRequests(formatted);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        alert("فشل في تحميل الطلبات");
      });
  }, []);

  const toggleDetails = (id) => {
    setVisibleDetails((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleFileChange = (id, e) => {
    const file = e.target.files[0];
    if (file) {
      setFileUploads((prev) => ({ ...prev, [id]: file }));
    }
  };

  const uploadFile = async (id) => {
    const file = fileUploads[id];
    if (!file) {
      alert("اختر ملفًا أولاً");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const BASE_URL = import.meta.env.VITE_API_BASE_URL;
      const response = await fetch(`${BASE_URL}/api/UploadFiles/UploadFile`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      setRequests((prev) =>
        prev.map((req) =>
          req.id === id ? { ...req, files: [...req.files, data.fileName] } : req
        )
      );

      alert("تم رفع الملف بنجاح");

      // Update request immediately with the uploaded file URL
      await updateRequestAfterUpload(id, data.fileName);
    } catch (err) {
      console.error(err);
      alert("حدث خطأ أثناء رفع الملف");
    }
  };

  const handleStatusChange = (id, status) => {
    setStatusUpdates((prev) => ({ ...prev, [id]: status }));
  };

  const updateStatus = async (id) => {
    const newStatus = statusUpdates[id];
    const description = descriptions[id] || "";
    const note = notes[id] || "";
    const uploadUrl = requests.find((req) => req.id === id)?.files?.slice(-1)[0] || "";

    if (!newStatus) return;

    try {
      const BASE_URL = import.meta.env.VITE_API_BASE_URL;
      const response = await fetch(`${BASE_URL}/api/Requests/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/plain",
        },
        body: JSON.stringify({
          token: localStorage.getItem("token"),
          status: reverseStatusMap[newStatus] || newStatus,
          uploadUrl,
          description,
          notes: note,
        }),
      });

      const data = await response.json();

      if (response.ok && data.isSuccess) {
        setRequests((prev) =>
          prev.map((req) =>
            req.id === id ? { ...req, status: newStatus } : req
          )
        );
        alert("✅ تم تحديث الطلب بنجاح");
      } else {
        alert("❌ فشل في تحديث الطلب");
      }
    } catch (err) {
      console.error(err);
      alert("خطأ في الاتصال بالسيرفر");
    }
  };

  const updateRequestAfterUpload = async (id, uploadUrl) => {
    const currentStatus = statusUpdates[id] || requests.find((r) => r.id === id)?.status || "قيد التنفيذ";
    const description = descriptions[id] || "";
    const note = notes[id] || "";

    try {
      const BASE_URL = import.meta.env.VITE_API_BASE_URL;
      const response = await fetch(`${BASE_URL}/api/Requests/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/plain",
        },
        body: JSON.stringify({
          token: localStorage.getItem("token"),
          status: reverseStatusMap[currentStatus] || "New",
          uploadUrl,
          description,
          notes: note,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.isSuccess) {
        alert("⚠️ تم رفع الملف لكن فشل تحديث الطلب");
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ تم رفع الملف لكن حدث خطأ أثناء تحديث الطلب");
    }
  };

  return (
    <div className="p-4 space-y-6 mt-[80px] bg-gray-50 min-h-screen">
      <div className="overflow-x-auto rounded-xl shadow-md bg-white p-4">
        <h2 className="text-2xl font-bold text-gray-700 mb-6 border-b pb-2">طلبات المصمم</h2>
        <table className="min-w-[900px] w-full text-sm text-right text-gray-700">
          <thead className="bg-gray-200 text-gray-800 text-base">
            <tr>
              <th className="p-3">رقم الطلب</th>
              <th className="p-3">العميل</th>
              <th className="p-3">نوع الطلب</th>
              <th className="p-3">الحالة</th>
              <th className="p-3">تحديث الحالة</th>
              <th className="p-3">رفع ملف</th>
              <th className="p-3">تفاصيل</th>
            </tr>
          </thead>
          <tbody>
            {requests.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center text-gray-500 py-6">
                  مفيش طلبات دلوقتي
                </td>
              </tr>
            ) : (
              requests.map((req) => (
                <React.Fragment key={req.id}>
                  <tr className="border-b hover:bg-gray-100 transition">
                    <td className="p-3">{req.id}</td>
                    <td className="p-3">{req.client}</td>
                    <td className="p-3">{req.type}</td>
                    <td className="p-3 font-semibold text-blue-600">{req.status}</td>
                    <td className="p-3 space-y-1">
                      <select
                        className="w-full border px-2 py-1 rounded bg-white text-gray-800"
                        value={statusUpdates[req.id] || req.status}
                        onChange={(e) => handleStatusChange(req.id, e.target.value)}
                      >
                        <option value="New">قيد التنفيذ</option>
                        <option value="WaitingForClient">بانتظار مراجعة العميل</option>
                      </select>
                      <button
                        onClick={() => updateStatus(req.id)}
                        className="w-full bg-green-600 hover:bg-green-700 text-white py-1 rounded"
                      >
                        تحديث الحالة
                      </button>
                    </td>
                    <td className="p-3 space-y-1">
                      <input
                        type="file"
                        onChange={(e) => handleFileChange(req.id, e)}
                        className="w-full text-sm"
                      />
                      <button
                        onClick={() => uploadFile(req.id)}
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-1 rounded"
                      >
                        رفع
                      </button>
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => toggleDetails(req.id)}
                        className="w-full border border-gray-400 text-gray-800 px-3 py-1 rounded hover:bg-yellow-100"
                      >
                        {visibleDetails[req.id] ? "إخفاء" : "عرض"}
                      </button>
                    </td>
                  </tr>

                  {visibleDetails[req.id] && (
                    <tr className="bg-gray-100 text-sm text-gray-600">
                      <td colSpan="7" className="p-4 space-y-3">
                        <div className="font-bold text-gray-700">رقم الطلب: {req.id}</div>
                        <div>تاريخ الطلب: {req.date}</div>
                        <div>نوع الطلب: {req.type}</div>
                        <div>تفاصيل الطلب: {req.description || "لا توجد تفاصيل"}</div>

                        <div>
                          <label className="block font-medium mb-1">الوصف:</label>
                          <textarea
                            className="w-full border rounded p-2"
                            value={descriptions[req.id] || ""}
                            onChange={(e) =>
                              setDescriptions((prev) => ({
                                ...prev,
                                [req.id]: e.target.value,
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className="block font-medium mb-1">ملاحظات:</label>
                          <textarea
                            className="w-full border rounded p-2"
                            value={notes[req.id] || ""}
                            onChange={(e) =>
                              setNotes((prev) => ({
                                ...prev,
                                [req.id]: e.target.value,
                              }))
                            }
                          />
                        </div>

                        <div className="flex gap-4 justify-end pt-3">
                          <button
                            onClick={() =>
                              alert(req.files[0] ? `ملف العميل:\n${req.files[0]}` : "لا يوجد ملف من العميل")
                            }
                            className="bg-gray-700 hover:bg-gray-800 text-white py-1 px-4 rounded"
                          >
                            ملفات العميل
                          </button>
                          <button
                            onClick={() => {
                              const designerFile = fileUploads[req.id];
                              alert(designerFile ? `ملف المصمم:\n${designerFile.name}` : "لم يتم اختيار ملف من المصمم بعد");
                            }}
                            className="bg-purple-700 hover:bg-purple-800 text-white py-1 px-4 rounded"
                          >
                            ملفات المصمم
                          </button>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
      <Footer />
    </div>
  );
};

export default DesignerDashboard;
