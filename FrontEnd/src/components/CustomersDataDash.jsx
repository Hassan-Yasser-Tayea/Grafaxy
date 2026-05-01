import React, { useEffect } from 'react';
import { ShoppingCart, Users, Box, DollarSign, Search, UserCircle } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import AdminDashboard from './DashboardCard ';

const DashboardCard = ({ icon: Icon, title, value }) => (
  <div className="bg-white p-4 rounded-2xl shadow hover:shadow-md transition">
    <div className="flex items-center justify-between mb-2">
      <h3 className="text-sm font-semibold text-gray-500">{title}</h3>
      <Icon className="h-5 w-5 text-gray-400" />
    </div>
    <p className="text-xl font-bold">{value}</p>
  </div>
);

export default function CustomersDataDash() {
  useEffect(() => {
    const fetchNumberOfCustomers = async () => {
      try {
        const BASE_URL = import.meta.env.VITE_API_BASE_URL;
        const response = await fetch(`${BASE_URL}/api/Users`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log('Fetched Nuber Of Users:', data.length -1); 
        localStorage.setItem('NumbersOfCustomers', JSON.stringify(data.length-1));
      } catch (error) {
        console.error('Error fetching number Of Users:', error.message);
      }
    };

    fetchNumberOfCustomers();
  }, []);


    useEffect(() => {
    const fetchNumberOfProducts= async () => {
      try {
        const BASE_URL = import.meta.env.VITE_API_BASE_URL;
        const response = await fetch(`${BASE_URL}/api/Products`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log('Fetched Nuber Of Products:', data.length); 
        localStorage.setItem('NumbersOfProducts', JSON.stringify(data.length));
      } catch (error) {
        console.error('Error fetching number Of Products:', error.message);
      }
    };

    fetchNumberOfProducts();
  }, []);



    useEffect(() => {
    const fetchNumberOfOrders = async () => {
      try {
        const BASE_URL = import.meta.env.VITE_API_BASE_URL;
        const response = await fetch(`${BASE_URL}/api/Order`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log('Fetched Orders:', data.length);
        localStorage.setItem('NumbersOfOrders', JSON.stringify(data.length));
      } catch (error) {
        console.error('Error fetching Number Of orders:', error.message);
      }
    };

    fetchNumberOfOrders();
  }, []);

  return (
    <div className="min-h-screen flex bg-gray-100">
      
      <aside className="w-64 bg-white p-4 shadow-md">
        <h2 className="text-2xl font-bold text-blue-600 mb-6">Admin Panel</h2>
        <nav className="space-y-4">
         <NavLink to='orders' className="block text-gray-700 hover:text-blue-600">Orders1</NavLink>
          <NavLink to="Products" className="block text-gray-700 hover:text-blue-600">Products</NavLink>
          <NavLink to="Customers" className="block text-gray-700 hover:text-blue-600">Customers</NavLink>
        </nav>
      </aside>

      <main className="flex-1 p-6">
        
       
        

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <DashboardCard title="Total Revenue" value="$52,340" icon={DollarSign} />
          <DashboardCard title="Total Orders" value={localStorage.getItem("NumbersOfOrders")} icon={ShoppingCart} />
          <DashboardCard title="Total Customers" value={localStorage.getItem("NumbersOfCustomers")} icon={Users} />
          <DashboardCard title="Total Products" value={localStorage.getItem("NumbersOfProducts")} icon={Box} />
        </div>

        <div>
          <div className="container">
            <h1>this Customers AdminDashboard</h1>
          </div>
        </div>
      </main>
    </div>
  );
}
