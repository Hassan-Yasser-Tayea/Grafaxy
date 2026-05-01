import React, { useEffect, useState } from 'react';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react'; // مكتبة أيقونات

const AboutPlan = () => {
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState('');

  const token = window.localStorage.getItem('token')?.replace(/"/g, '') || '';
  const BASE_URL = import.meta.env.VITE_API_BASE_URL;


  useEffect(() => {
    const fetchPlanData = async () => {
      try {
        const response = await fetch(`${BASE_URL}/api/UserSubscriptions/${token}`, {
          headers: { accept: 'text/plain' },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch subscription');
        }

        const data = await response.json();

        if (data.subscriptionID === 0 || data.message === 'string') {
          setError('لم يتم العثور على بيانات اشتراك.');
          return;
        }

        const formattedPlan = {
          name: data.planName || 'غير معروف',
          startDate: new Date(data.startDate).toLocaleDateString(),
          endDate: new Date(data.endDate).toLocaleDateString(),
          status: data.status || 'غير معروف',
        };

        setPlan(formattedPlan);
      } catch (err) {
        console.error(err);
        setError('الرجاء الاشتراك في الخطط الشهريه');
      }
    };

    fetchPlanData();
  }, []);

  return (
    <div className="bg-[#1f1f1f] shadow-lg rounded-2xl p-6 mt-10 border border-gray-700">
      <h2 className="text-3xl font-bold mb-6 text-white border-b pb-2 border-gray-600">
        معلومات الباقة
      </h2>

      {error && (
        <div className="flex items-center gap-2 text-red-500 bg-red-100 bg-opacity-10 p-4 rounded-md">
          <AlertCircle className="w-5 h-5" />
          <span>{error}</span>
        </div>
      )}

      {!error && !plan && (
        <div className="flex items-center gap-2 text-white animate-pulse">
          <Loader2 className="animate-spin" />
          <span>جاري تحميل بيانات الاشتراك...</span>
        </div>
      )}

      {plan && (
        <div className="space-y-4 mt-4 text-white">
          <div className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-400 font-semibold">اسم الباقة:</span>
            <span className="font-bold">{plan.name}</span>
          </div>
          <div className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-400 font-semibold">تاريخ البدء:</span>
            <span className="font-medium">{plan.startDate}</span>
          </div>
          <div className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-400 font-semibold">تاريخ الانتهاء:</span>
            <span className="font-medium">{plan.endDate}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400 font-semibold">الحالة:</span>
            <span className={`font-bold ${plan.status === 'نشط' ? 'text-green-400' : 'text-yellow-400'}`}>
              {plan.status}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AboutPlan;
