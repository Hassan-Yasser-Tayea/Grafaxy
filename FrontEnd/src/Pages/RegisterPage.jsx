import React, { useState } from "react";

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    profileImage: "", // دا هيبقى URL
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("كلمة المرور وتأكيدها غير متطابقين");
      return;
    }

    const payload = {
      fullName: formData.fullName,
      email: formData.email,
      passwordHash: formData.password,
      phone: formData.phone,
      profileImage: "stringIMgURL", // لو مش حاطط صورة نحط نص افتراضي
    };

    try {
      const BASE_URL = import.meta.env.VITE_API_BASE_URL;
      const response = await fetch(`${BASE_URL}/api/Users/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "*/*",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Error: ${response.status} - ${errorText}`);
      }

      const result = await response.json();
      console.log("User registered:", result);

      alert("تم إنشاء الحساب بنجاح!");
      localStorage.setItem("token", result.token);

      setFormData({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        phone: "",
        profileImage: "",
      });
    } catch (error) {
      console.error("Registration error:", error);
      alert("حدث خطأ أثناء إنشاء الحساب. راجع التفاصيل في الكونسول.");
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-[#020000] dark:bg-gray-900 px-4">
      <div className="w-full max-w-lg bg-[#ffc107] dark:bg-gray-800 rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-white dark:text-white mb-6">
          إنشاء حساب جديد
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-white font-bold mb-1">الاسم بالكامل</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded bg-gray-100 dark:bg-gray-700 dark:text-white"
            />
          </div>

          <div className="mb-4">
            <label className="block text-white font-bold mb-1">البريد الإلكتروني</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded bg-gray-100 dark:bg-gray-700 dark:text-white"
            />
          </div>

          <div className="mb-4">
            <label className="block text-white font-bold mb-1">رقم الهاتف</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded bg-gray-100 dark:bg-gray-700 dark:text-white"
            />
          </div>

          <div className="mb-4">
            <label className="block text-white font-bold mb-1">كلمة المرور</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded bg-gray-100 dark:bg-gray-700 dark:text-white"
            />
          </div>

          <div className="mb-4">
            <label className="block text-white font-bold mb-1">تأكيد كلمة المرور</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded bg-gray-100 dark:bg-gray-700 dark:text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded hover:bg-white hover:text-black font-bold transition"
          >
            إنشاء حساب
          </button>
        </form>

        <p className="text-sm text-center mt-4 text-white font-bold">
          لديك حساب بالفعل؟{" "}
          <a href="/login" className="text-black font-bold hover:underline">
            تسجيل الدخول
          </a>
        </p>
      </div>
    </section>
  );
};

export default Register;
