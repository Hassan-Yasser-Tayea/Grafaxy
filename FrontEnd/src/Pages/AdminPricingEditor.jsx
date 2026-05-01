import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminPricingEditor = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const BASE_URL = import.meta.env.VITE_API_BASE_URL;
    fetch(`${BASE_URL}/api/SubscriptionPlans/all`)
      .then((res) => res.json())
      .then((data) => {
        setPlans(data || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching plans:", error);
        setLoading(false);
        toast.error("❌ فشل تحميل الخطط", { position: "top-center" });
      });
  }, []);

  const handleChange = (index, field, value) => {
    const updatedPlans = [...plans];
    updatedPlans[index][field] =
      ["price", "maxDesigns", "maxRevisions", "deliveryTimeRange", "planID"].includes(field)
        ? Number(value)
        : value;
    setPlans(updatedPlans);
  };

  const handleCheckboxChange = (index, field) => {
    const updatedPlans = [...plans];
    updatedPlans[index][field] = !updatedPlans[index][field];
    setPlans(updatedPlans);
  };

  const cleanPlan = (plan) => ({
    planID: plan.planID,
    planName: plan.planName,
    price: Number(plan.price),
    maxDesigns: Number(plan.maxDesigns),
    deliveryTimeRange: String(plan.deliveryTimeRange),
    maxRevisions: Number(plan.maxRevisions),
    unlimitedDesigns: plan.unlimitedDesigns,
    unlimitedRevisions: plan.unlimitedRevisions,
  });

  const handleSave = () => {
    const adminToken = window.localStorage.getItem("token");

    const selectedPlans = plans.slice(0, 4);
    const cleanedPlans = selectedPlans.map(cleanPlan);
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

    fetch(`${BASE_URL}/api/SubscriptionPlans/update?adminToken=${adminToken}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cleanedPlans),
    })
      .then((res) => res.text())
      .then((text) => {
        console.log("✅ Response:", text);
        toast.success("✅ تم التحديث بنجاح", { position: "top-center" });
      })
      .catch((err) => {
        console.error("❌ Error:", err);
        toast.error("❌ فشل التحديث. برجاء المحاولة لاحقًا.", { position: "top-center" });
      });
  };

  if (loading) {
    return <div className="text-center mt-10 text-xl">جاري تحميل البيانات...</div>;
  }

  return (
    <div className="p-6 max-w-7xl mx-auto mt-10">
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        تعديل خطط التسعير
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 sm:grid-cols-1 gap-6">
        {plans.map((plan, index) => (
          <div
            key={plan.planID ?? index}
            className="bg-white border border-gray-200 rounded-2xl shadow-xl p-6 space-y-5 hover:shadow-2xl transition duration-300"
          >
            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-600">عنوان الباقة</label>
              <input
                className="w-full p-2 border border-gray-300 rounded-lg"
                value={plan.planName || ""}
                onChange={(e) => handleChange(index, "planName", e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-600">السعر (جنيه)</label>
              <input
                type="number"
                className="w-full p-2 border border-gray-300 rounded-lg"
                value={plan.price || 0}
                onChange={(e) => handleChange(index, "price", e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-600">عدد التصاميم</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  className="flex-1 p-2 border border-gray-300 rounded-lg disabled:opacity-50"
                  disabled={plan.unlimitedDesigns}
                  value={plan.maxDesigns || 0}
                  onChange={(e) => handleChange(index, "maxDesigns", e.target.value)}
                />
                <label className="flex items-center gap-1 text-sm">
                  <input
                    type="checkbox"
                    className="form-checkbox h-4 w-4 text-green-600"
                    checked={plan.unlimitedDesigns}
                    onChange={() => handleCheckboxChange(index, "unlimitedDesigns")}
                  />
                  غير محدود
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-600">عدد التعديلات</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  className="flex-1 p-2 border border-gray-300 rounded-lg disabled:opacity-50"
                  disabled={plan.unlimitedRevisions}
                  value={plan.maxRevisions || 0}
                  onChange={(e) => handleChange(index, "maxRevisions", e.target.value)}
                />
                <label className="flex items-center gap-1 text-sm">
                  <input
                    type="checkbox"
                    className="form-checkbox h-4 w-4 text-green-600"
                    checked={plan.unlimitedRevisions}
                    onChange={() => handleCheckboxChange(index, "unlimitedRevisions")}
                  />
                  غير محدود
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-600">مدة التسليم (بالساعات)</label>
              <input
                type="number"
                className="w-full p-2 border border-gray-300 rounded-lg"
                value={plan.deliveryTimeRange || 0}
                onChange={(e) => handleChange(index, "deliveryTimeRange", e.target.value)}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-10">
        <button
          onClick={handleSave}
          className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-3 rounded-xl shadow-md transition"
        >
          حفظ التعديلات
        </button>

        {/* ✅ Toast Container لإظهار الإشعارات */}
        <ToastContainer />
      </div>
    </div>
  );
};

export default AdminPricingEditor;
