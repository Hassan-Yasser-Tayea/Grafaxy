import React, { useState, useEffect } from "react";

const PaymentPage = () => {
  const [vodafoneImage, setVodafoneImage] = useState(null);
  const [subscriptionStatus, setSubscriptionStatus] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const userToken = localStorage.getItem("token")?.replace(/"/g, "") || "";

  useEffect(() => {
    const plan = JSON.parse(localStorage.getItem("SelectedPlan"));
    if (plan) setSelectedPlan(plan);
  }, []);

  const handleImageChange = (e) => {
    setErrorMessage("");
    const file = e.target.files?.[0];
    if (file) {
      const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
      if (!allowedTypes.includes(file.type)) {
        return setErrorMessage("❌ نوع الملف غير مدعوم، الرجاء رفع صورة (jpeg, png, gif, webp).");
      }
      if (file.size > 5 * 1024 * 1024) {
        return setErrorMessage("❌ حجم الملف كبير جداً، الرجاء رفع صورة أقل من 5 ميجابايت.");
      }
      setVodafoneImage(file);
    }
  };

  const handleImageUpload = async () => {
    if (!vodafoneImage) return setErrorMessage("❌ يرجى اختيار صورة أولاً.");
    setIsSubmitting(true);
    setErrorMessage("");
    setSubscriptionStatus("");

    try {
      const formData = new FormData();
      formData.append("imageFile", vodafoneImage);
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

      const res = await fetch(`${BASE_URL}/api/UserSubscriptions/Upload`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("فشل رفع الصورة.");

      const data = await res.json();
      localStorage.setItem("PaymentImageURL", JSON.stringify(data.fileName));
      setUploadedImageUrl(data.imageUrl);
      setSubscriptionStatus("✅ تم رفع الصورة بنجاح");

      await handleAddSubscription();
    } catch (err) {
      console.error(err);
      setErrorMessage("❌ حدث خطأ أثناء رفع الصورة.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddSubscription = async () => {
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

     const apiUrl = `${BASE_URL}/api/UserSubscriptions/add`;

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "*/*"
      },
      body: JSON.stringify({
        userToken:window.localStorage.getItem('token'),
        planID: JSON.parse(window.localStorage.getItem('SelectedPlan')).planID,
        imageURL:JSON.parse(window.localStorage.getItem('PaymentImageURL'))
      })
    });

    if (!response.ok) {
      throw new Error(`Server returned ${response.status}`);
    }

    const result = await response.json();
    console.log("Subscription created:", result);
    return result;
  } catch (error) {
    console.error("Error creating subscription:", error);
    return null;
  }
    // try {
    //   const response = await fetch("https://localhost:7265/api/UserSubscriptions/add", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //       "Accept": "*/*"
    //     },
    //     body: JSON.stringify({
    //       userToken: userToken,
    //       planID: selectedPlan?.planID,
    //       imageURL: JSON.parse(localStorage.getItem("PaymentImageURL")) // ✅ تصحيح هنا
    //     })
    //   });

    //   if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    //   const result = await response.json();
    //   console.log("✅ Success:", result);
    //   setSubscriptionStatus("✅ تم الاشتراك بنجاح");
    // } catch (err) {
    //   console.error(err);
    //   setErrorMessage("❌ حدث خطأ أثناء إضافة الاشتراك.");
    // }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-screen-sm bg-[#ffc107] shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-bold mb-6 text-center text-black">تفاصيل الخطة المختارة</h2>

        {selectedPlan ? (
          <div className="mb-6 p-6 bg-white rounded-2xl shadow-xl border border-yellow-300">
            <h3 className="text-2xl text-center font-bold text-yellow-600 mb-4">{selectedPlan.planName}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-800">
              <div className="flex justify-between"><span>💰 السعر:</span><span className="font-bold text-green-700">{selectedPlan.price} ج.م</span></div>
              <div className="flex justify-between"><span>⏳ المدة:</span><span className="font-bold">{selectedPlan.duration} يوم</span></div>
              <div className="flex justify-between"><span>🎨 عدد التصاميم:</span><span className="font-bold">{selectedPlan.maxDesigns}</span></div>
              <div className="flex justify-between"><span>🛠️ عدد التعديلات:</span><span className="font-bold">{selectedPlan.maxRevisions}</span></div>
              <div className="flex justify-between"><span>🚚 مدة التسليم:</span><span className="font-bold">{selectedPlan.deliveryTimeRange} يوم</span></div>
              <div className="flex justify-between"><span>♾️ تصاميم غير محدودة:</span><span className="font-bold">{selectedPlan.unlimitedDesigns ? "نعم" : "لا"}</span></div>
              <div className="flex justify-between"><span>♻️ تعديلات غير محدودة:</span><span className="font-bold">{selectedPlan.unlimitedRevisions ? "نعم" : "لا"}</span></div>
            </div>
          </div>
        ) : (
          <p className="text-center text-white mb-6">جاري تحميل تفاصيل الخطة...</p>
        )}

        <h2 className="text-xl font-bold mb-4 text-center text-black">رفع صورة إثبات الدفع</h2>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="block w-full mb-4 border border-gray-300 rounded p-2 text-sm"
        />

        {vodafoneImage && (
          <img
            src={URL.createObjectURL(vodafoneImage)}
            alt="Preview"
            className="max-h-64 mb-4 rounded border object-contain mx-auto"
          />
        )}

        {errorMessage && <p className="text-red-600 font-semibold mb-4 text-center">{errorMessage}</p>}
        {subscriptionStatus && <p className="text-green-600 font-semibold mb-4 text-center">{subscriptionStatus}</p>}

        <button
          onClick={handleImageUpload}
          disabled={isSubmitting || subscriptionStatus === "✅ تم الاشتراك بنجاح"}
          className={`w-full ${isSubmitting ? "bg-gray-500" : "bg-green-600 hover:bg-green-700"} text-white py-2 rounded transition text-lg`}
        >
          {isSubmitting ? "جارٍ المعالجة..." : "اشترك الآن"}
        </button>

        {uploadedImageUrl && (
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-700 mb-1">رابط الصورة:</p>
            <a
              href={uploadedImageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline break-all"
            >
              {uploadedImageUrl}
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;
