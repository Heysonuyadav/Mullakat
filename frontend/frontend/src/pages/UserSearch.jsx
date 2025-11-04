import { useState, useEffect } from "react";

export default function UserSearch() {
  const [query, setQuery] = useState("");
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Logged-in user data from localStorage
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // Example: fetch users from API (temporary dummy data)
    const fetchedUsers = [
      {
        id: 1,
        name: "Aman Kumar",
        username: "aman_001",
        avatar: "https://i.pravatar.cc/100?img=12",
      },
      {
        id: 2,
        name: "Sonu Yadav",
        username: "yourstoryblock",
        avatar: "https://i.pravatar.cc/100?img=25",
      },
      {
        id: 3,
        name: "Krish Verma",
        username: "krish_vibes",
        avatar: "https://i.pravatar.cc/100?img=40",
      },
    ];
    setUsers(fetchedUsers);
  }, []);

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.username.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-500 p-4">
      {/* ===== Logged-in User Info ===== */}
      {user && (
        <div className="bg-white/10 backdrop-blur-lg text-white rounded-2xl shadow-2xl w-full max-w-md p-6 mb-8 flex items-center gap-4">
          <img
            src={user.avatar || "https://i.pravatar.cc/100?img=55"}
            alt="User Avatar"
            className="w-14 h-14 rounded-full border-2 border-yellow-400"
          />
          <div>
            <h2 className="font-semibold text-lg">{user.username}</h2>
            <p className="text-white/70">Logged in</p>
          </div>
        </div>
      )}

      {/* ===== Search Section ===== */}
      <div className="bg-white/10 backdrop-blur-lg text-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 md:p-8">
        <h1 className="text-3xl font-bold mb-6 text-center">User Search</h1>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or username..."
          className="w-full px-4 py-3 rounded-full text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-inner mb-6"
        />

        {/* ===== Filtered User Results ===== */}
        {filteredUsers.length > 0 ? (
          <ul className="space-y-3 max-h-[55vh] overflow-y-auto">
            {filteredUsers.map((u) => (
              <li
                key={u.id}
                className="bg-white/20 hover:bg-white/30 transition rounded-full p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={u.avatar}
                    alt={u.name}
                    className="w-12 h-12 rounded-full object-cover overflow-hidden border-2 border-yellow-400"
                  />
                  <div>
                    <h2 className="font-semibold text-lg">{u.name}</h2>
                    <p className="text-sm text-white/70">@{u.username}</p>
                  </div>
                </div>

                <button className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-medium hover:bg-yellow-300 transition">
                  View Profile
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-white/70 mt-6">
            No users found matching your search.
          </p>
        )}
      </div>
    </div>
  );
}
