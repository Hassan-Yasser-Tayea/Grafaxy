import React, { useState } from 'react';

const designers = [
  { id: 1, name: 'Alice Johnson' },
  { id: 2, name: 'Bob Williams' },
  { id: 3, name: 'Charlie Brown' },
  { id: 4, name: 'Diana Prince' },
];

const tasksList = [
  {
    title: 'تصميم شعار',
    description: 'إنشاء شعار احترافي يعبر عن هوية العلامة التجارية.',
    suggestedDueDate: '2025-06-15',
    estimatedDuration: '3 أيام',
  },
  {
    title: 'تطوير صفحة رئيسية',
    description: 'تصميم وتكويد الصفحة الرئيسية باستخدام HTML و CSS و JavaScript.',
    suggestedDueDate: '2025-06-18',
    estimatedDuration: '5 أيام',
  },
  {
    title: 'إعداد ملف تعريفي للشركة',
    description: 'تصميم ملف PDF يشمل خدمات ومنتجات الشركة بشكل احترافي.',
    suggestedDueDate: '2025-06-20',
    estimatedDuration: '2 أيام',
  },
  {
    title: 'تصميم صفحة تسجيل الدخول',
    description: 'تصميم واجهة مستخدم سلسة وبسيطة لصفحة تسجيل الدخول.',
    suggestedDueDate: '2025-06-17',
    estimatedDuration: '1 يوم',
  },
];

function AssignTask() {
  const [selectedDesigner, setSelectedDesigner] = useState('');
  const [selectedTaskTitle, setSelectedTaskTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [estimatedDuration, setEstimatedDuration] = useState('');
  const [message, setMessage] = useState('');

  const handleTaskChange = (title) => {
    setSelectedTaskTitle(title);
    const task = tasksList.find((t) => t.title === title);
    if (task) {
      setDescription(task.description);
      setDueDate(task.suggestedDueDate);
      setEstimatedDuration(task.estimatedDuration);
    } else {
      setDescription('');
      setDueDate('');
      setEstimatedDuration('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedDesigner || !selectedTaskTitle || !description || !dueDate) {
      setMessage('الرجاء تعبئة جميع الحقول.');
      return;
    }

    const task = {
      designerId: selectedDesigner,
      title: selectedTaskTitle,
      description,
      dueDate,
      estimatedDuration,
    };

    console.log('تم إرسال المهمة:', task);
    setMessage('✔️ تم تعيين المهمة بنجاح!');
    setSelectedDesigner('');
    setSelectedTaskTitle('');
    setDescription('');
    setDueDate('');
    setEstimatedDuration('');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-lg">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">تعيين مهمة لموظف</h2>
        {message && (
          <div className="mb-4 text-sm text-center text-green-600 font-medium">{message}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* اختيار الموظف */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">اختر الموظف</label>
            <select
              value={selectedDesigner}
              onChange={(e) => setSelectedDesigner(e.target.value)}
              className="w-full p-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">-- اختر موظفًا --</option>
              {designers.map((designer) => (
                <option key={designer.id} value={designer.id}>
                  {designer.name}
                </option>
              ))}
            </select>
          </div>

          {/* اختيار المهمة */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">اختر اسم المهمة</label>
            <select
              value={selectedTaskTitle}
              onChange={(e) => handleTaskChange(e.target.value)}
              className="w-full p-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">-- اختر مهمة --</option>
              {tasksList.map((task, index) => (
                <option key={index} value={task.title}>
                  {task.title}
                </option>
              ))}
            </select>
          </div>

          {/* وصف المهمة */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">وصف المهمة</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
              rows="4"
              placeholder="تفاصيل المهمة..."
            />
          </div>

          {/* مدة التنفيذ */}
          {estimatedDuration && (
            <div>
              <label className="block text-gray-700 font-medium mb-1">مدة التنفيذ</label>
              <input
                type="text"
                value={estimatedDuration}
                readOnly
                className="w-full p-2 border rounded-lg bg-gray-100 text-gray-700"
              />
            </div>
          )}

          {/* تاريخ التسليم */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">تاريخ التسليم</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* زر الإرسال */}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            تعيين المهمة
          </button>
        </form>
      </div>
    </div>
  );
}

export default AssignTask;
