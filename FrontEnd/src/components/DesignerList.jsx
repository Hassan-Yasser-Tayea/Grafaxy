import React, { useState, useEffect } from 'react';

function DesignerList() {
  const [designers, setDesigners] = useState([]);
  const [selectedDesigner, setSelectedDesigner] = useState(null);
  const [accountId, setAccountId] = useState('');
  const [message, setMessage] = useState('');

  const token =window.localStorage.getItem("token");

  // ✅ Fetch designers from API on load
  useEffect(() => {
    const fetchDesigners = async () => {
      try {
        const BASE_URL = import.meta.env.VITE_API_BASE_URL;
        const response = await fetch(`${BASE_URL}/api/Users/GetAllDesigners?token=${token}`);
        const data = await response.json();

        if (response.ok) {
          // Convert API data to front-end format
          const formattedDesigners = data.map((d) => ({
            id: d.userID,
            name: d.fullName,
            phone: d.phone,
            email: `${d.fullName.toLowerCase().replace(/\s/g, '')}@example.com`,
            imageUrl: `https://placehold.co/100x100/9e9e9e/ffffff?text=${d.fullName.charAt(0)}`,
            profileUrl: '#',
          }));
          setDesigners(formattedDesigners);
        } else {
          setMessage('❌ فشل في تحميل قائمة المصممين.');
        }
      } catch (err) {
        console.error(err);
        setMessage('❌ حدث خطأ أثناء الاتصال بالخادم.');
      }
    };

    fetchDesigners();
  }, []);

  const openDetails = (designer) => setSelectedDesigner(designer);
  const closeDetails = () => setSelectedDesigner(null);

  const changeToDesigner = async () => {
    const id = parseInt(accountId);
    if (!id) {
      setMessage('❌ الرجاء إدخال رقم معرف صحيح.');
      setTimeout(() => setMessage(''), 4000);
      return;
    }

    try {
      const BASE_URL = import.meta.env.VITE_API_BASE_URL;
      const response = await fetch(`${BASE_URL}/api/Users/convert-client-to-designer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', accept: '*/*' },
        body: JSON.stringify({ userId: id, adminToken: token }),
      });

      const result = await response.json();
      if (response.ok) {
        const updated = designers.map((designer) =>
          designer.id === id ? { ...designer, accountType: 'مصمم' } : designer
        );
        setDesigners(updated);
        setMessage(`✅ ${result.message}`);
        window.location.reload();
      } else {
        setMessage(`❌ ${result.message || 'حدث خطأ أثناء التحويل.'}`);
      }
    } catch (error) {
      console.error(error);
      setMessage('❌ فشل الاتصال بالخادم.');
    }

    setTimeout(() => setMessage(''), 4000);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center font-sans mt-[80px]">
      <div className="container max-w-5xl mx-auto bg-white p-6 rounded-xl shadow-md">
        <div className="mb-6 text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">تغيير نوع الحساب إلى "مصمم"</h2>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mb-2">
            <input
              type="number"
              value={accountId}
              onChange={(e) => setAccountId(e.target.value)}
              placeholder="أدخل ID المصمم"
              className="border border-gray-300 rounded px-4 py-2 w-64 appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [appearance:textfield]"
            />
            <button
              onClick={changeToDesigner}
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
            >
              تحويل الحساب
            </button>
          </div>
          {message && <p className="text-sm text-gray-700">{message}</p>}
        </div>

        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-8">Grafixy مصممو منصة</h1>

        {/* ✅ عرض قائمة المصممين */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {designers.map((designer) => (
            <div
              key={designer.id}
              className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition cursor-pointer flex items-center space-x-4"
              onClick={() => openDetails(designer)}
            >
            
              <div>
                
                <h2 className="text-xl font-bold text-gray-900">{designer.name}</h2>
                <p className="text-indigo-600">{designer.title}</p>
                <p className="text-sm text-gray-600">{designer.specialty}</p>
                {designer.accountType && (
                  <p className="text-sm text-green-600 mt-1">نوع الحساب: {designer.accountType}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ نافذة التفاصيل */}
      {selectedDesigner && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4"
          onClick={closeDetails}
        >
          <div
            className="bg-white p-6 rounded-xl shadow-xl max-w-md w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeDetails}
              className="absolute top-3 right-3 text-2xl font-bold text-gray-500 hover:text-gray-700"
            >
              &times;
            </button>
            <div className="text-center">
             
              <h2 className="text-2xl font-bold text-gray-800 mb-1">{selectedDesigner.name}</h2>
              <p className="text-indigo-600 text-lg">{selectedDesigner.title}</p>
              <p className="text-sm text-gray-500 mb-3">{selectedDesigner.specialty}</p>
              <p className="italic text-gray-700 mb-4">{selectedDesigner.bio}</p>
              <div className="text-left">
                <p className="text-sm text-gray-700 mb-2">
                  <p className="font-semibold">ID : {selectedDesigner.id}</p>
                  <span className="font-semibold">البريد الإلكتروني:</span>{' '}
                  <a href={`mailto:${selectedDesigner.email}`} className="text-blue-600 hover:underline">
                    {selectedDesigner.email}
                  </a>
                </p>
                <p className="text-sm text-gray-700 mb-2">

                  <span className="font-semibold">رقم الهاتف:</span>{' '}
                  <a href={`tel:${selectedDesigner.phone}`} className="text-blue-600 hover:underline">
                    {selectedDesigner.phone}
                  </a>
                </p>
               
                {selectedDesigner.accountType && (
                  <p className="text-sm text-green-600 mt-2">
                    نوع الحساب: {selectedDesigner.accountType}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DesignerList;
