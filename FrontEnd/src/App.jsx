import { createBrowserRouter, RouterProvider, createRoutesFromElements, Route } from 'react-router-dom';
import Home from './Pages/Home'
import AboutPage from './Pages/AboutPage'
import Login from './Pages/LoginPage'
import Register from './Pages/RegisterPage'
import ContactPage from './Pages/ContactPage'
import RootLayout from './components/layout/RootLayout'
import UserAccount from './Pages/UserAccount';
import CategoryLayout from './components/layout/CategoryLayout';
import ShopCategories from './components/Category/ShopCategories';
import Orders from './components/Orders';
import ProductsDataDash from './components/ProductsDataDash';
import CustomersDataDash from './components/CustomersDataDash';
import CreateAccount from './components/CreateAccount';
import PricingPage from './Pages/PricingPage';
import WhatWeOffer from './Pages/WhatWeOffer';
import EmployeeList from './components/DesignerList';
import AssignTask from './components/AssignTask';
import Dashboard from './Pages/Dashboard';
import AdminPricingEditor  from './Pages/AdminPricingEditor';
import PaymentPage from './Pages/PaymentPage';
import DesignerDashboard from './components/DesignerDashboard';
import ClientDashboard from './Pages/ClientDashboard';
import Projects from './Pages/Projects';
import ServicesPage from './Pages/ServicesPage';
import ForgotPasswordFlow from './components/ForgotPasswordFlow';
import UserSubscriptions from './Pages/UserSubscriptions';

const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="forgot-password" element={<ForgotPasswordFlow />} />
        <Route path="WhatWeOffer" element={<WhatWeOffer/>}/>
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path='account' element={<UserAccount/>} />
        <Route path='categories' element={<CategoryLayout/>}>
            <Route index element={<ShopCategories/>}/>
        </Route>
        <Route path="dashboard" element={<Dashboard/>}>
            <Route path="orders" element={<Orders/>}/>
            <Route path="products" element={<ProductsDataDash/>}/>
            <Route path="customers" element={<CustomersDataDash/>}/>
        </Route>
        <Route path='create-account' element={<CreateAccount/>}/>
        <Route path='employees' element={<EmployeeList/>}/>
        <Route path='assignTask' element={<AssignTask/>}/>
        <Route path='edite-price' element={<AdminPricingEditor />}/>
        <Route path='payment' element={<PaymentPage />}/>
        <Route path='designer' element={<DesignerDashboard/>}/>
        <Route path='client-dashboard' element={<ClientDashboard/>}/>
        <Route path ='projects' element={<Projects/>}/>
        <Route path="Services" element={<ServicesPage/>}/>
        <Route path='subsciptions' element={<UserSubscriptions/>}/>
      </Route>
    )
  );

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App;
