import React, { useEffect, useState } from 'react';

function UserSubscriptions() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);
  const [modalImage, setModalImage] = useState(null);

  const token = window.localStorage.getItem("token");
  const BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const apiUrl = `${BASE_URL}/api/UserSubscriptions/GetAll?token=${token}`;

  useEffect(() => {
    fetch(apiUrl)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch subscriptions');
        return res.json();
      })
      .then((data) => {
        setSubscriptions(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const activateSubscription = async (id) => {
    setUpdatingId(id);
    try {
      const response = await fetch(

        `${BASE_URL}/api/UserSubscriptions/Activate/${id}?token=${token}`,
        {
          method: 'PUT',
          headers: {
            Accept: 'application/json',
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to activate subscription');
      }

      setSubscriptions((prev) =>
        prev.map((sub) =>
          sub.subscriptionID === id ? { ...sub, status: 'Active' } : sub
        )
      );
    } catch (error) {
      alert(`❌ Error: ${error.message}`);
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <div className="p-4 text-center">🔄 Loading...</div>;
  if (error) return <div className="p-4 text-center text-red-600">❌ {error}</div>;

  const inactiveSubscriptions = subscriptions.filter((sub) => sub.status !== 'Active');

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-center">User Subscriptions</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 shadow rounded">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2 border">#</th>
              <th className="p-2 border">Client Name</th>
              <th className="p-2 border">Plan Name</th>
              <th className="p-2 border">Start Date</th>
              <th className="p-2 border">End Date</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Image</th>
              <th className="p-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {inactiveSubscriptions.length === 0 ? (
              <tr>
                <td colSpan="8" className="p-4 text-center text-gray-500">
                  لا توجد اشتراكات بحاجة للتفعيل حاليًا.
                </td>
              </tr>
            ) : (
              inactiveSubscriptions.map((sub, idx) => {
                const imageUrl =
                  sub.imageURL.startsWith('http') || sub.imageURL.includes('localhost')
                    ? sub.imageURL
                    : `${BASE_URL}/uploads/${sub.imageURL}`;

                return (
                  <tr key={sub.subscriptionID} className="hover:bg-gray-50">
                    <td className="p-2 border">{idx + 1}</td>
                    <td className="p-2 border">{sub.clientName}</td>
                    <td className="p-2 border">{sub.planName}</td>
                    <td className="p-2 border">{new Date(sub.startDate).toLocaleString()}</td>
                    <td className="p-2 border">{new Date(sub.endDate).toLocaleString()}</td>
                    <td className="p-2 border">{sub.status}</td>
                    <td className="p-2 border">
                      <img
                        src={imageUrl}
                        alt="Subscription"
                        onClick={() => setModalImage(imageUrl)}
                        className="w-16 h-16 object-cover rounded cursor-pointer hover:scale-105 transition-transform"
                      />
                    </td>
                    <td className="p-2 border">
                      <button
                        onClick={() => activateSubscription(sub.subscriptionID)}
                        className="bg-green-600 hover:bg-green-700 text-white text-sm px-3 py-1 rounded disabled:opacity-50"
                        disabled={updatingId === sub.subscriptionID}
                      >
                        {updatingId === sub.subscriptionID
                          ? 'Activating...'
                          : 'Activate'}
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* ✅ Modal Overlay لعرض الصورة */}
      {modalImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setModalImage(null)}
        >
          <img
            src={modalImage}
            alt="Full View"
            className="max-w-[90%] max-h-[90%] rounded shadow-lg border-4 border-white"
          />
        </div>
      )}
    </div>
  );
}

export default UserSubscriptions;
