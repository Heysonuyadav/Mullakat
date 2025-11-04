import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { User } from "lucide-react";

export default function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-500 to-pink-400 p-4">
      <div className="w-full max-w-sm sm:max-w-md bg-white/10 backdrop-blur-lg border border-white/30 rounded-2xl shadow-2xl p-6 sm:p-8 flex flex-col items-center text-center text-white">
        
        {/* Profile Icon */}
        <div className="bg-white/20 p-4 rounded-full mb-4 shadow-lg">
          <User className="w-12 h-12 text-white" />
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-6 tracking-wide drop-shadow-md">
          Profile
        </h1>

        {/* Info Box */}
        <div className="w-full bg-white/15 rounded-xl p-6 shadow-inner">
          {user ? (
            <>
              <p className="text-lg mb-2 break-all">
                <strong>Username:</strong> {user.username}
              </p>
              <p className="text-lg mb-4 break-all">
                <strong>Email:</strong> {user.email}
              </p>

              <button
                onClick={handleLogout}
                className="w-full bg-red-500 hover:bg-red-600 py-2 rounded-lg font-semibold transition-all duration-300 shadow-md"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <p className="text-lg mb-6">
                No profile found. Please login or register.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => navigate("/login")}
                  className="w-full bg-green-500 hover:bg-green-600 py-2 rounded-lg font-semibold transition-all duration-300 shadow-md"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate("/register")}
                  className="w-full bg-blue-500 hover:bg-blue-600 py-2 rounded-lg font-semibold transition-all duration-300 shadow-md"
                >
                  Register
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
