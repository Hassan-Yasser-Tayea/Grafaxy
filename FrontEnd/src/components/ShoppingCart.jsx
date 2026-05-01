import React, { useState, useEffect } from 'react';

const ShoppingCart = () => {
  const [cartItems, setCartItems] = useState([]);
  const cartId = 15;

  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const BASE_URL = import.meta.env.VITE_API_BASE_URL;
        const response = await fetch(`${BASE_URL}/api/Cart/${cartId}/items`);
        const data = await response.json();

        const detailedItems = await Promise.all(
          data.map(async (item) => {
            const BASE_URL = import.meta.env.VITE_API_BASE_URL;
            const productRes = await fetch(`${BASE_URL}/api/Products/${item.ProductID}`);
            const productData = await productRes.json();

            return {
              id: item.CartItemID,
              productID: item.ProductID,
              name: productData.productName,
              image: productData.imageURL,
              price: productData.price,
              quantity: item.Quantity
            };
          })
        );

        setCartItems(detailedItems);
      } catch (error) {
        console.error('Error fetching cart items or product details:', error);
      }
    };

    fetchCartItems();
  }, [cartId]);

  // حذف عنصر
  const removeFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="space-y-6">
          {cartItems.map(item => (
            <div key={item.id} className="flex items-center justify-between bg-gray-50 p-4 rounded-md shadow-sm">
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded object-cover" />
                <div>
                  <h4 className="font-semibold text-gray-800">{item.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <label htmlFor={`quantity-${item.id}`} className="text-sm text-gray-600">Quantity:</label>
                    <input
                      type="number"
                      id={`quantity-${item.id}`}
                      min="1"
                      max="100"
                      value={item.quantity}
                      readOnly
                      className="w-16 px-2 py-1 border border-gray-300 rounded text-center bg-gray-100 cursor-not-allowed"
                    />
                  </div>
                  <p className="text-sm text-gray-600 mt-1">Price: ${item.price}</p>
                </div>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center border-t pt-4">
            <span className="text-xl font-bold text-gray-800">Total:</span>
            <span className="text-xl font-bold text-blue-600">${total.toFixed(2)}</span>
          </div>
        </div>
      )}
      <div className="text-right mt-4">
            <button
            onClick={() => alert('Order Done Successfully')}
              className="w-48 bg-green-600 text-white py-2 px-4 rounded-2xl hover:bg-green-700 transition font-semibold shadow-md text-center"
            >
              Order Now
            </button>
          </div>
    </div>
    
  );
};

export default ShoppingCart;
