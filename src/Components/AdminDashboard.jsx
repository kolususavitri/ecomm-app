import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  const approveUser = (email) => {
    const updatedUsers = users.map((user) =>
      user.email === email ? { ...user, approved: true } : user
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setUsers(updatedUsers);
  };

  const logout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/");
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <button onClick={logout}>Logout</button>

      <h3>Registered Users</h3>

      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        users.map((user) => (
          <div key={user.email} style={{ marginBottom: "10px" }}>
            <p>Email: {user.email}</p>

            {user.approved ? (
              <span style={{ color: "green" }}>Approved ✅</span>
            ) : (
              <button onClick={() => approveUser(user.email)}>
                Approve
              </button>
            )}

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default AdminDashboard;
