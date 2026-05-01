import React, { useState, useEffect } from "react";
import Footer from "../components/Footer/Footer";

const Dashboard = () => {
  const [stats, setStats] = useState({
    clients: 0,
    designers: 0,
    totalRequests: 0,
    completedRequests: 0,
  });

  const [requests, setRequests] = useState([]);
  const [designers, setDesigners] = useState([]);
  const [selectedDesigner, setSelectedDesigner] = useState({});
  const [visibleDetails, setVisibleDetails] = useState({});

  useEffect(() => {
    const token = window.localStorage.getItem("token");
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

    // 📊 Fetch statistics
    fetch(`${BASE_URL}/api/Requests/AdminStatistics?token=${token}`)
      .then((res) => res.json())
      .then((data) => {
        setStats({
          clients: data.clientsNumber,
          designers: data.designersNumber,
          totalRequests: data.totalRequests,
          completedRequests: data.complitedRequests,
        });
      })
      .catch((err) => console.error("Error fetching stats:", err));

    // 📥 Fetch requests
    fetch(`${BASE_URL}/api/Requests?token=${token}`)
      .then((res) => res.json())
      .then((data) => {
        const transformed = data.map((req) => ({
          id: req.requestID,
          client: req.clientName,
          type: req.requestType,
          status: req.status,
          description: req.description,
          date: new Date(req.createdAt).toLocaleDateString("ar-EG"),
          files: req.clientUploadURL ? [req.clientUploadURL] : [],
        }));
        setRequests(transformed);
      })
      .catch((err) => console.error("Error fetching requests:", err));

    // 👤 Fetch designers
    fetch(`${BASE_URL}/api/Users/GetAllDesigners?token=${token}`)
      .then((res) => res.json())
      .then((data) => setDesigners(data))
      .catch((err) => console.error("Error fetching designers:", err));
  }, []);

  const assignDesigner = (requestId) => {
    const designerId = selectedDesigner[requestId];
    const token = window.localStorage.getItem("token");

    if (designerId) {
      const BASE_URL = import.meta.env.VITE_API_BASE_URL;
      fetch(`${BASE_URL}/api/Requests/Assign`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          token: token,
          requestID: requestId,
          designerID: parseInt(designerId),
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          alert(data.message);
          setRequests((prev) =>
            prev.map((req) =>
              req.id === requestId ? { ...req, status: "قيد التنفيذ" } : req
            )
          );
        })
        .catch((err) => {
          console.error("Error assigning designer:", err);
          alert("فشل في تعيين المصمم.");
        });
    }
  };

  const handleDesignerChange = (requestId, value) => {
    setSelectedDesigner((prev) => ({ ...prev, [requestId]: value }));
  };

  const toggleDetails = (requestId) => {
    setVisibleDetails((prev) => ({ ...prev, [requestId]: !prev[requestId] }));
  };

  const filteredRequests = requests.filter((req) => req.status !== "مكتمل");

  return (
    <div className="p-4 space-y-6 mt-[80px]">
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-3 text-center">
          العملاء: {stats.clients}
        </div>
        <div className="bg-white rounded-lg shadow p-3 text-center">
          المصممين: {stats.designers}
        </div>
        <div className="bg-white rounded-lg shadow p-3 text-center">
          إجمالي الطلبات: {stats.totalRequests}
        </div>
        <div className="bg-white rounded-lg shadow p-3 text-center">
          الطلبات المنفذة: {stats.completedRequests}
        </div>
      </div>

      <div className="overflow-x-auto">
        <h2 className="text-lg font-semibold my-4">الطلبات الجارية</h2>

        {filteredRequests.length === 0 ? (
          <div className="bg-yellow-100 text-yellow-800 p-4 rounded text-center font-semibold">
            لا توجد طلبات بحاجة إلى تعيين مصمم حالياً.
          </div>
        ) : (
          <table className="min-w-[700px] w-full border text-sm">
            <thead>
              <tr className="border-b bg-gray-100">
                <th className="p-2 text-right">رقم الطلب</th>
                <th className="p-2 text-right">العميل</th>
                <th className="p-2 text-right">نوع الطلب</th>
                <th className="p-2 text-right">الحالة</th>
                <th className="p-2 text-right">تعيين مصمم</th>
                <th className="p-2 text-right">تنفيذ</th>
                <th className="p-2 text-right">تفاصيل</th>
              </tr>
            </thead>
            <tbody className="text-white font-bold">
              {filteredRequests.map((req) => (
                <React.Fragment key={req.id}>
                  <tr className="border-b">
                    <td className="p-2 text-right">{req.id}</td>
                    <td className="p-2 text-right">{req.client}</td>
                    <td className="p-2 text-right">{req.type}</td>
                    <td className="p-2 text-right">{req.status}</td>
                    <td className="p-2 text-right">
                      <select
                        className="border rounded px-2 py-1 text-black"
                        value={selectedDesigner[req.id] || ""}
                        onChange={(e) =>
                          handleDesignerChange(req.id, e.target.value)
                        }
                      >
                        <option value="" disabled>
                          اختر مصمم
                        </option>
                        {designers.map((d) => (
                          <option key={d.userID} value={d.userID}>
                            {d.fullName}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-2 text-right">
                      <button
                        onClick={() => assignDesigner(req.id)}
                        className="bg-blue-600 text-white px-3 py-1 rounded"
                      >
                        تعيين
                      </button>
                    </td>
                    <td className="p-2 text-right">
                      <button
                        onClick={() => toggleDetails(req.id)}
                        className="border border-gray-400 px-3 py-1 rounded"
                      >
                        {visibleDetails[req.id] ? "إخفاء" : "عرض"}
                      </button>
                    </td>
                  </tr>

                  {visibleDetails[req.id] && (
                    <tr className="bg-gray-50">
                      <td
                        colSpan="7"
                        className="p-4 text-right text-sm text-gray-700"
                      >
                        <div className="mb-2 font-semibold">
                          رقم الطلب: {req.id}
                        </div>
                        <div className="mb-2">تاريخ الطلب: {req.date}</div>
                        <div className="mb-2">نوع الطلب: {req.type}</div>
                        <div className="mb-2">
                          تفاصيل الطلب:{" "}
                          {req.description || "لا توجد تفاصيل إضافية"}
                        </div>
                        <div className="mb-2">
                          الملفات المرفقة:
                          <ul className="list-disc pr-6 mt-1">
                            {req.files?.map((file, index) => (
                              <li key={index}>
                                <a
                                  href={file}
                                  className="text-blue-600 underline cursor-pointer"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  download
                                >
                                  {file.split("/").pop()}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;
