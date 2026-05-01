import React, { useState, useEffect } from "react";
import Footer from "../components/Footer/Footer";

const ClientDashboard = () => {
  const [requests, setRequests] = useState([]);
  const [visibleDetails, setVisibleDetails] = useState({});
  const [editMode, setEditMode] = useState({});
  const [editData, setEditData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [newRequest, setNewRequest] = useState({
    requestType: "",
    notes: "",
    description: "",
    clientUploadURL: "",
    token: `${window.localStorage.getItem('token')}`
  });
 async function uploadFile() {
  const input = document.getElementById("fileInput");
  const file = input.files[0];
  if (!file) {
    alert("❗ الرجاء اختيار ملف أولاً");
    return;
  }

  const formData = new FormData();
  formData.append("file", file);

  try {
    const BASE_URL = import.meta.env.VITE_API_BASE_URL;
    const response = await fetch(`${BASE_URL}/api/Requests/UploadFile`, {
      method: "POST",
      body: formData,
      headers: {
        Accept: "*/*"
      }
    });

    if (!response.ok) {
      throw new Error("❌ فشل رفع الملف");
    }

    const data = await response.json();
    const downloadLink = `${BASE_URL}/api/Requests/GetFile/${data.fileName}`;

    window.localStorage.setItem('uploadFileLink',downloadLink);
    return downloadLink;

  } catch (error) {
    console.error(error);
    alert("⚠️ حدث خطأ أثناء رفع الملف");
  }
}






 async function uploadUpdatedFileFile() {
  const input = document.getElementById("updatedfile");
  const file = input.files[0];
  if (!file) {
    return;
  }

  const formData = new FormData();
  formData.append("file", file);

  try {
    const BASE_URL = import.meta.env.VITE_API_BASE_URL;
    const response = await fetch(`${BASE_URL}/api/Requests/UploadFile`, {
      method: "POST",
      body: formData,
      headers: {
        Accept: "*/*"
      }
    });

    if (!response.ok) {
      throw new Error("❌ فشل رفع الملف");
    }

    const data = await response.json();
    const downloadLink = `${BASE_URL}/api/Requests/GetFile/${data.fileName}`;

    window.localStorage.setItem('UpdatedFileLink',downloadLink);
    return downloadLink;

  } catch (error) {
    console.error(error);
    alert("⚠️ حدث خطأ أثناء رفع الملف");
  }
}



 
  const fetchData = () => {
    const token =window.localStorage.getItem('token');
    const BASE_URL = import.meta.env.VITE_API_BASE_URL;
    fetch(`${BASE_URL}/api/Requests?token=${token}`)
      .then((res) => {
        if (!res.ok) throw new Error("فشل تحميل البيانات");
        return res.json();
      })
      .then((data) => {
        const formatted = data.map((item) => ({
          id: item.requestID,
          clientName: item.clientName || "غير محدد",
          clientPhone: item.clientPhone || "غير متوفر",
          designer: item.designerName || "غير محدد",
          type: item.requestType,
          status: item.status,
          description: item.description,
          notes: item.notes || "",
          date: item.createdAt?.split("T")[0],
          deadline: item.deadline?.split("T")[0] || "غير محدد",
          filesFromDesigner: item.designerUploadURL ? [item.designerUploadURL] : [],
          filesFromClient: item.clientUploadURL ? [item.clientUploadURL] : []
        }));
        setRequests(formatted);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("⚠️ فشل تحميل الطلبات");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const toggleDetails = (id) => {
    setVisibleDetails((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRequest((prev) => ({ ...prev, [name]: value }));
  };
async function uploadImageFile(file) {
  const BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const apiUrl = `${BASE_URL}/api/UploadFiles/UploadFile`;

  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Upload failed with status ${response.status}`);
    }

    const result = await response.json();
    console.log("File uploaded:", result);
    return result;
  } catch (error) {
    console.error("Error uploading file:", error);
    return null;
  }
}

  const handleSubmit = () => {
    uploadFile();
    const BASE_URL = import.meta.env.VITE_API_BASE_URL;
    fetch(`${BASE_URL}/api/Requests`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "text/plain"
      },
      body: JSON.stringify({
        token: window.localStorage.getItem("token") ,
        requestType: newRequest.requestType,
        description: newRequest.description,
        notes: newRequest.notes,
        uploadUrl: window.localStorage.getItem("uploadFileLink")
      })
    })
      .then((res) => {
        if (!res.ok) throw new Error("فشل إرسال الطلب");
        return res.json();
      })
      .then((data) => {
        alert(`✅ تم إنشاء الطلب بنجاح\n🔢 رقم الطلب: ${data.requestID}`);
        setNewRequest({
          requestType: "",
          notes: "",
          description: "",
          clientUploadURL: "",
          token: ""
        });
        setShowForm(false);
        fetchData();
      })
      .catch((err) => {
        console.error(err);
        alert("❌ فشل إرسال الطلب");
      });
  };

  const startEdit = (req) => {
    setEditMode((prev) => ({ ...prev, [req.id]: true }));
    setEditData({
      id: req.id,
      token: newRequest.token,
      description: req.description,
      notes: req.notes,
      uploadUrl: req.filesFromClient[0] || "",
      status: req.status
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

const handleEditSubmit = async () => {
  try {
    // استنى لحد ما الملف يترفع
    await uploadUpdatedFileFile();
const BASE_URL = import.meta.env.VITE_API_BASE_URL;
    const response = await fetch(`${BASE_URL}/api/Requests/${editData.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Accept: "text/plain"
      },
      body: JSON.stringify({
        token: window.localStorage.getItem('token'),
        description: editData.description,
        notes: editData.notes,
        uploadUrl: window.localStorage.getItem("UpdatedFileLink"),
        status: editData.status
      })
    });

    if (!response.ok) throw new Error("فشل التعديل");

    const data = await response.json();

    alert(`✅ تم التعديل: ${data.message}`);
    setEditMode((prev) => ({ ...prev, [editData.id]: false }));
    fetchData();

  } catch (err) {
    console.error("❌ فشل التعديل:", err);
    alert("❌ حدث خطأ أثناء التعديل");
  }
};


  // ✅ لتحميل الملف من السيرفر
  const downloadFile = async (fileName) => {
    try {
      const BASE_URL = import.meta.env.VITE_API_BASE_URL;
      const response = await fetch(`${BASE_URL}/api/Requests/GetFile/${fileName}`, {
        method: "GET",
        headers: {
          Accept: "*/*"
        }
      });

      if (!response.ok) throw new Error("❌ فشل تحميل الملف");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      alert("⚠️ حدث خطأ أثناء تحميل الملف");
    }
  };

  return (
    <div className="p-6 mt-[80px] font-sans text-gray-800">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-right text-gray-900 border-b pb-2">
          لوحة تحكم العميل
        </h2>

        <div className="mb-4 text-left">
          <button
            onClick={() => setShowForm((prev) => !prev)}
            className={`${
              showForm ? "bg-red-600 hover:bg-red-700" : "bg-indigo-600 hover:bg-indigo-700"
            } text-white px-4 py-2 rounded transition`}
          >
            {showForm ? "✖️ إلغاء" : "➕ إضافة طلب جديد"}
          </button>
        </div>

        {showForm && (
          <div className="mb-6 bg-gray-100 p-4 rounded shadow">
            <h3 className="text-xl font-semibold mb-4">📝 بيانات الطلب</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select name="requestType" value={newRequest.requestType} onChange={handleInputChange} className="border p-2 rounded">
                <option value="">اختر نوع الطلب</option>
                <option value="new design">new design</option>
                <option value="تصميم سوشيال ميديا">تصميم سوشيال ميديا</option>
                <option value="هوية بصرية">هوية بصرية</option>
                <option value="تعديل تصميم">تعديل تصميم</option>
                <option value="أخرى">أخرى</option>
              </select>
              <input name="notes" placeholder="ملاحظات" value={newRequest.notes} onChange={handleInputChange} className="border p-2 rounded" />
              <input name="description" placeholder="وصف الطلب" value={newRequest.description} onChange={handleInputChange} className="border p-2 rounded" />
               <input type="file"  placeholder=" رفع الملف" id="fileInput"/>
            </div>
            <button onClick={handleSubmit} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
              إرسال الطلب
            </button>

          </div>
        )}

        {loading ? (
          <div className="text-center py-10">⏳ جاري تحميل الطلبات...</div>
        ) : error ? (
          <div className="text-center py-10 text-red-600">{error}</div>
        ) : (
          <div className="overflow-x-auto rounded shadow border">
            <table className="min-w-[1200px] w-full text-sm text-right bg-[yellow] font-bold">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="p-3 border-b">#</th>
                  <th className="p-3 border-b">اسم المصمم</th>
                  <th className="p-3 border-b">نوع الطلب</th>
                  <th className="p-3 border-b">الحالة</th>
                  <th className="p-3 border-b">تاريخ</th>
                  <th className="p-3 border-b">الموعد النهائي</th>
                  <th className="p-3 border-b">ملاحظات</th>
                  <th className="p-3 border-b">ملف العميل</th>
                  <th className="p-3 border-b">ملف المصمم</th>
                  <th className="p-3 border-b">خيارات</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((req) => (
                  <React.Fragment key={req.id}>
                    <tr className="hover:bg-gray-50 border-b">
                      <td className="p-3">{req.id}</td>
                      <td className="p-3">{req.designer}</td>
                      <td className="p-3">{req.type}</td>
                      <td className="p-3">{req.status}</td>
                      <td className="p-3">{req.date}</td>
                      <td className="p-3">{req.deadline}</td>
                      <td className="p-3">{req.notes}</td>
                      <td className="p-3">
                        <button
                          onClick={() => {
                            const fileUrl = req.filesFromClient[0];
                            if (fileUrl) {
                              const fileName = fileUrl.split("/").pop();
                              downloadFile(fileName);
                            } else {
                              alert("⚠️ لا يوجد رابط للملف");
                            }
                          }}
                          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
                        >
                          تنزيل
                        </button>
                      </td>
                          <td className="p-3">
                        <button
                          onClick={() => {
                            const fileUrl = req.filesFromDesigner[0];
                            if (fileUrl) {
                              const fileName = fileUrl.split("/").pop();
                              downloadFile(fileName);
                            } else {
                              alert("⚠️ لا يوجد رابط للملف");
                            }
                          }}
                          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
                        >
                          تنزيل
                        </button>
                      </td>
                      <td className="p-3 space-y-1 flex flex-col items-end">
                        <button onClick={() => toggleDetails(req.id)} className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition w-full">
                          {visibleDetails[req.id] ? "إخفاء" : "عرض"}
                        </button>
                        <button onClick={() => startEdit(req)} className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition w-full">
                          تعديل
                        </button>
                      </td>
                    </tr>

                    {visibleDetails[req.id] && (
                      <tr className="bg-gray-50">
                        <td colSpan="11" className="p-4 text-sm leading-relaxed">
                          <div className="mb-2 font-semibold text-gray-800">تفاصيل الطلب #{req.id}</div>
                          <div className="mb-2">📅 تاريخ: {req.date}</div>
                          <div className="mb-2">📆 الموعد النهائي: {req.deadline}</div>
                          <div className="mb-2">👤 اسم العميل: {req.clientName}</div>
                          <div className="mb-2">📱 الهاتف: {req.clientPhone}</div>
                          <div className="mb-2">📝 الوصف: {req.description}</div>
                          <div className="mb-2">📌 الملاحظات: {req.notes}</div>
                        </td>
                      </tr>
                    )}

                    {editMode[req.id] && (
                     <tr className="bg-yellow-50">
  <td colSpan="11" className="p-4 text-sm">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div className="flex flex-col">
        <label className="mb-1 text-gray-700">الوصف</label>
        <input
          name="description"
          value={editData.description}
          onChange={handleEditChange}
          className="border p-2 rounded"
        />
      </div>
      <div className="flex flex-col">
        <label className="mb-1 text-gray-700">ملاحظات</label>
        <input
          name="notes"
          value={editData.notes}
          onChange={handleEditChange}
          className="border p-2 rounded"
        />
      </div>
      <div className="flex flex-col">
  <label className="mb-1 text-gray-700">الحالة</label>
  <select
    name="status"
    value={editData.status}
    onChange={handleEditChange}
    className="border p-2 rounded"
  >
    <option value="">اختر الحالة</option>
    <option value="edit_request">طلب تعديل</option>
    <option value="Accepted">مكتمل</option>
    <option value="Canceld">ملغي</option>
  </select>
</div>

      <div className="flex flex-col">
        <label className="mb-1 text-gray-700">رفع ملف جديد</label>
        <input type="file"  id='updatedfile'/>
      </div>
    </div>
    <div className="mt-3 flex gap-2">
      <button
        onClick={handleEditSubmit}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        حفظ
      </button>
      <button
        onClick={() => setEditMode((prev) => ({ ...prev, [req.id]: false }))}
        className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
      >
        إلغاء
      </button>
    </div>
  </td>
</tr>

                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default ClientDashboard;
