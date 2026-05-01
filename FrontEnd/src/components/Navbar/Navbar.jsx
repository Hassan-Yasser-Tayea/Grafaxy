import { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FaChevronDown, FaBars, FaTimes } from 'react-icons/fa';
const MenuLinks = [
  { id: 1, name: 'الرئيسيه', link: '/' },
  { id: 2, name: 'الباقات', link: '/pricing' },
  { id: 5, name: 'هنقدملك ايه؟', link: '/WhatWeOffer' },
  {id:6,name:'اعمالنا ', link:'/projects'},
  {id:6,name:'خدماتنا ', link:'/Services'},
  { id: 3, name: 'احنا مين', link: '/about' },
  { id: 4, name: 'ازاي تتواصل معانا', link: '/contact' },
];

const Navbar = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState('');
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const userData = JSON.stringify(localStorage.getItem('userData'));

 const UserData= window.localStorage.getItem("userData");
    const UserDataObj = JSON.parse(UserData);

    if(UserDataObj !=null && UserDataObj != undefined && UserDataObj != 'undefined')
    {
    const storedRole =UserDataObj['role']?.replace(/"/g, '');
    const storedName = UserDataObj['fullName']?.replace(/"/g, '');
    if (storedRole && storedName) {
      setIsLoggedIn(true);
      setRole(storedRole);
      setUserName(storedName);
    }else {
      setIsLoggedIn(false);
      setRole('');
      setUserName('');
    }

    }
   
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
    setIsLoggedIn(false);
  };

  return (
    <header  className="fixed top-0 left-0 w-full z-50 bg-[#1a191b] shadow-md dark:bg-[#1a191b]">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <img src="/logo.png" className="h-10 w-auto rounded" alt="Logo" />
        </a>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-6 ">
          {MenuLinks.map(({ id, name, link }) => (
            <NavLink
              key={id}
              to={link}
              className="text-[#ffffff] dark:text-white hover:text-[#FFC107] font-semibold transition"
            >
              {name}
            </NavLink>
          ))}
        </nav>

        {/* User Area */}
        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="flex items-center gap-1 font-medium text-[#ffffff] dark:text-white hover:text-[#FFC107]"
              >
                مرحباً {userName}
                <FaChevronDown
                  className={`transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {dropdownOpen && (
                <ul className="absolute right-0  mt-2 w-44 bg-black dark:bg-gray-800 rounded shadow-lg z-50 border dark:border-[#1a191b]">
                  {role === 'Admin' && (
                    <li>
                      <NavLink
                        to="/dashboard"
                        className="block px-4 py-2 hover:text-[#ffc107]  text-white font-bold dark:hover:bg-[#1a191b] text-sm"
                      >
                         Dashboard
                      </NavLink>
                    </li>
                  )}
                   {role === 'Designer' && (
                    <li>
                      <NavLink
                        to="/designer"
                        className="block px-4 py-2 text-white font-bold hover:text-[#ffc107] text-sm"
                      >
                         Dashboard
                      </NavLink>
                    </li>
                  )}
                  {(role === 'Admin' || role === 'Client' || role === 'Designer' ) &&

                  ( <li>
                    <NavLink
                      to="/account"
                      className="block px-4 py-2 text-white font-bold hover:text-[#FFC107] dark:hover:bg-[#1a191b] text-sm"
                    >
                      Account
                    </NavLink>
                  </li>)

                  }

                  {role === 'Client' && (
                    <li>
                      <NavLink
                        to="/client-dashboard"
                        className="block px-4 py-2 text-white font-bold hover:text-[#FFC107] dark:hover:bg-[#1a191b] text-sm"
                      >
                         Dashboard
                      </NavLink>
                    </li>
                  )}
                  {role === 'Admin' && (
                    <li>
                      <NavLink
                        to="/employees"
                        className="block px-4 py-2 hover:text-[#ffc107] text-white font-bold dark:hover:bg-[#1a191b] text-sm"
                      >
                        Employees
                      </NavLink>
                    </li>
                    
                  )}
                  <li>
                    {role === 'Admin' && (
                     <li>
                      <NavLink
                        to="/edite-price"
                        className="block px-4 py-2  hover:text-[#ffc107] text-white font-bold  dark:hover:bg-[#1a191b] text-sm"
                      >
                       Edite Price
                      </NavLink>
                    </li>
                    )}
                    {role === 'Admin' && (
                     <li>
                      <NavLink
                        to="/subsciptions"
                        className="block px-4 py-2  hover:text-[#ffc107] text-white font-bold  dark:hover:bg-[#1a191b] text-sm"
                      >
                        subsciptions
                      </NavLink>
                    </li>
                    )}
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 hover:text-[#FFC107]  text-sm text-white font-bold"
                    >
                      تسجيل الخروج
                    </button>
                  </li>
                </ul>
              )}
            </div>
          ) : (
            <NavLink
              to="/login"
              className="text-sm font-bold text-[#ffffff] dark:text-white hover:text-[#FFC107]"
            >
              تسجيل الدخول
            </NavLink>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-2xl lg:hidden text-white  dark:text-black"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 py-4 bg-black dark:bg-gray-900 border-t dark:border-[#1a191b]">
          <nav className="flex flex-col gap-4 mt-2 font-bold hover:-primary">
            {MenuLinks.map(({ id, name, link }) => (
              <NavLink
                key={id}
                to={link}
                className="text-[#ffffff] hover:text-[#FFC107] font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                {name}
              </NavLink>
            ))}
            {isLoggedIn ? (
              <>
                {role === 'Admin' && (
                  <NavLink
                    to="/dashboard"
                    className="text-sm text-[#ffffff] dark:text-[#1a191b] hover:text-[#FFC107]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Admin Dashboard
                  </NavLink>
                )}
                <button
                  onClick={handleLogout}
                  className="text-sm  font-bold text-[#1a191b] text-left"
                >
                  تسجيل الخروج
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                className="text-sm font-bold text-[#1a191b] dark:text-white hover:text-[#1a191b]"
                onClick={() => setMobileMenuOpen(false)}
              >
              <span className='text-xl'>تhسجيل الدخول</span>
              </NavLink>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
