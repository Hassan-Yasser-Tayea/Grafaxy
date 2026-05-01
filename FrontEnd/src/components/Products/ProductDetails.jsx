import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cartIdi, setCartId] = useState(); // قيمة ثابتة مؤقتًا، يمكنك تعديلها لاحقًا
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`${BASE_URL}/api/Products/${id}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setProduct(data);

        console.log(data);
        console.log(data.productID);
        setCartId(data.cartId);
      // تأكد من أن cartId موجود في الـ API
        setLoading(false);
      } catch (error) {
        setError(error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);
  

const AddCartItem = (product) => {
  const cartItem = {
    cartId:localStorage.getItem("CartId"), // cart ID ثابت مؤقتًا أو ممكن تخزنه من login
    productId:product.productID, // تأكد من اسم الحقل في الـ API
    quantity: localStorage.getItem('NumberOfProductItems') || 1 // أو خليه input من المستخدم
  };
  fetch(`${BASE_URL}/api/Cart/add`, {
    method: 'POST',
    headers: {
      'Accept': '*/*',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(cartItem)
  })
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok: ' + response.statusText);
    }
    return response.json();
  })
  .then(data => {
    console.log('Success:', data);
    alert("Product added to cart successfully!");
    alert(product.cartId);
  })
  .catch(error => {
    console.error('Error:', error);
    alert("Error adding product to cart.");
    alert("Product ID : " + product.productID);
  });
};
  if (loading) return <div className="text-center mt-10 text-blue-600 dark:text-blue-400">Loading product details...</div>;
  if (error) return <div className="text-center mt-10 text-red-600 dark:text-red-400">Error: {error.message}</div>;
  if (!product) return <div className="text-center mt-10 text-gray-600 dark:text-gray-400">Product not found.</div>;

  const imageUrl = product.imageUrl || 'https://via.placeholder.com/400x300?text=No+Image';

  return (
    <div className="max-w-3xl mx-auto mt-12 px-6 py-8 bg-white dark:bg-gray-800 shadow-lg rounded-2xl border border-gray-100 dark:border-gray-700">
      <h1 className="text-3xl font-bold mb-6 text-blue-800 dark:text-blue-300 text-center">Product Details</h1>

      <div className="mb-6">
        <img
        src={product.imageURL}
          alt={product.productName}
          className="w-full h-72 object-cover rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm"
        />
      </div>

      <div className="space-y-4 text-gray-700 dark:text-gray-300 text-lg">
        <div className="flex justify-between">
          <span className="font-semibold">Product Name:</span>
          <span>{product.productName}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-semibold">Price:</span>
          <span className="text-green-600 dark:text-green-400 font-bold">${product.price}</span>
        </div>

        <div className="flex flex-col">
          <span className="font-semibold mb-1">Description:</span>
          <p className="text-gray-600 dark:text-gray-400">{product.description || 'No description available.'}</p>
        </div>
      </div>
<div className="flex flex-col max-w-xs mt-4 container mx-auto">
  <label htmlFor="quantity" className="font-semibold mb-1 text-gray-700 dark:text-gray-300">
    Quantity:
  </label>
  <input
    type="number"
    id="quantity"
    name="quantity"
    min="1"
    max="100"
    defaultValue="1"
    onChange={(e) => {
      const value = e.target.value;
      localStorage.setItem('NumberOfProductItems', value);
    }}
    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-center text-base focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
  />
</div>


      <div className="mt-8 text-center">
        <button className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-300"
          onClick={ () => AddCartItem(product) }
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;
