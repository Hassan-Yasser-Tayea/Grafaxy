import React, { useState } from 'react';

const ChangePassword = () => {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Validation
    if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
      setError('من فضلك املأ كل الحقول.');
      return;
    }

    if (formData.newPassword.length < 6) {
      setError('كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل.');
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError('كلمتا المرور غير متطابقتين.');
      return;
    }

    const userData = JSON.parse(localStorage.getItem("userData") || "{}");
    const token =window.localStorage.getItem("token")?.replace(/"/g, '') ;
    if (!token) {
      setError('حدثت مشكلة في التوثيق. أعد تسجيل الدخول.');
      return;
    }

    try {
      setLoading(true);
      const BASE_URL = import.meta.env.VITE_API_BASE_URL;
      const response = await fetch(`${BASE_URL}/api/Users/ChangeOldPassword`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "*/*"
        },
        body: JSON.stringify({
          token: token,
          oldPassword: formData.currentPassword,
          newPassword: formData.newPassword
        })
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(data.message || "تم تغيير كلمة المرور بنجاح.");
        setFormData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      } else {
        setError(data.message || "فشل في تغيير كلمة المرور.");
      }
    } catch (err) {
      console.error(err);
      setError("حدث خطأ أثناء الاتصال بالخادم.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#1a191b] shadow-md rounded-xl p-6 mt-10 max-w-4xl mx-auto w-full">
      <h2 className="text-2xl font-bold mb-6 text-center text-white">تغيير كلمة المرور</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
          <div>
            <label className="block text-white font-bold mb-1">كلمة المرور الحالية</label>
            <input
              type={showPassword ? 'text' : 'password'}
              name="currentPassword"
              value={formData.currentPassword}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-xl bg-[#FFC107] placeholder:text-white focus:ring focus:border-white font-bold"
              placeholder="ادخل كلمة المرور الحالية"
            />
          </div>

          <div>
            <label className="block text-white font-bold mb-1">كلمة المرور الجديدة</label>
            <input
              type={showPassword ? 'text' : 'password'}
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-xl bg-[#FFC107] placeholder:text-white focus:ring focus:border-white font-bold"
              placeholder="ادخل كلمة المرور الجديدة"
            />
          </div>

          <div>
            <label className="block text-white font-bold mb-1">تأكيد كلمة المرور</label>
            <input
              type={showPassword ? 'text' : 'password'}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-xl bg-[#FFC107] placeholder:text-white focus:ring focus:border-white font-bold"
              placeholder="اعد إدخال كلمة المرور"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <input
            type="checkbox"
            id="showPassword"
            checked={showPassword}
            onChange={() => setShowPassword(!showPassword)}
            className="w-4 h-4 accent-[#FFC107] border-gray-300 rounded focus:ring-blue-500"
          />
          <label htmlFor="showPassword" className="text-sm text-white">إظهار كلمات المرور</label>
        </div>

        {error && <p className="text-red-500 text-sm font-bold">{error}</p>}
        {success && <p className="text-green-400 text-sm font-bold">{success}</p>}
        {loading && <p className="text-yellow-400 text-sm font-bold">جارٍ تغيير كلمة المرور...</p>}

        <div className="text-end">
          <button
            type="submit"
            disabled={loading}
            className="bg-[#FFC107] text-white px-6 py-2 rounded-xl hover:bg-white hover:text-[#FFC107] transition duration-200"
          >
            {loading ? "جارٍ التغيير..." : "تغيير كلمة المرور"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChangePassword;
