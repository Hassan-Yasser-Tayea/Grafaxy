import { User } from "lucide-react";
import { useState } from "react";
import { NavLink ,useNavigate} from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(null); // لتخزين التوكن
  const [error, setError] = useState("");

const navigate= useNavigate();




  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const BASE_URL = import.meta.env.VITE_API_BASE_URL;
      const response = await fetch(`${BASE_URL}/api/Users/login`, {
        method: "POST",
        headers: {
          "Accept": "*/*",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error("Login failed");
      }

      const data = await response.json();
      setToken(data.token);
      window.localStorage.setItem("token", data.token);
      alert(data.token);
     getUserDataByToken(data.token);
      // ممكن تخزن التوكن في localStorage لو هتستخدمه بعدين:
      // localStorage.setItem("token", data.token);

      // أو تحول المستخدم بعد تسجيل الدخول:
      // navigate("/dashboard");

    } catch (err) {
      console.error("Error during login:", err);
      setError("Invalid email or password");
    }
  };
function getUserDataByToken(token) {
  const BASE_URL = import.meta.env.VITE_API_BASE_URL;
  fetch(`${BASE_URL}/api/Users/GetUserData?token=${token}`, {
    method: 'GET',
    headers: {
      'Accept': '*/*'
    }
  })
    .then(response => {
      if (!response.ok) {
        throw new Error('Failed to fetch user data.');
      }
      return response.json();
    })
    .then(data => {
      window.localStorage.setItem("userData", JSON.stringify(data)); // تخزين البيانات
      navigate('/')
      window.location.reload();
    })
    .catch(error => {
      alert(error.message); // عرض الخطأ الحقيقي
    });
}


  return (
    <section className="min-h-screen flex items-center justify-center bg-[#020000] dark:bg-gray-900 px-4">
      <div className="w-full max-w-md bg-[#ffc107] dark:bg-gray-800 rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-white dark:text-white mb-6">
          Login
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-4 text-white">
            <label className="block text-white font-bold dark:text-gray-300 mb-2">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="w-full px-4 py-2 rounded border text-black focus:outline-none focus:ring-2 focus:ring-[#020000] dark:bg-gray-700 dark:text-white"
            />
          </div>

          <div className="mb-4">
            <label className="block text-white font-bold dark:text-gray-300 mb-2">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="********"
              className="w-full px-4 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-[#020000] dark:bg-gray-700 dark:text-white"
            />
          </div>

          {error && (
            <p className="text-red-600 font-semibold mb-4 text-sm">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-[#020000] font-bold text-white py-2 rounded hover:bg-primary-dark transition"
          >
            Login
          </button>
         <div className="flex justify-between mt-4">
  <NavLink to="/register">
    <p className="text-sm text-white font-bold dark:text-gray-300 hover:underline">
      Create Account
    </p>
  </NavLink>

  <NavLink to="/forgot-password">
    <p className="text-sm text-white font-bold dark:text-gray-300 hover:underline">
      Forgot Password?
    </p>
  </NavLink>
</div>

          
        </form>

      </div>
    </section>
  );
};

export default Login;
