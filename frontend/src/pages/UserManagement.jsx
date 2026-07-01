import { useEffect, useState } from "react";

import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const emptyForm = {
  name: "",
  email: "",
  password: "",
  role: "student",
};

const getUserId = (user) => user?._id || user?.id;

const UserManagement = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingUserId, setDeletingUserId] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadUsers = async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await api.get("/users");
      setUsers(response.data.data.users);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Unable to load users");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setIsSubmitting(true);

    try {
      const response = await api.post("/users", formData);
      setUsers((current) =>
        [...current, response.data.data.user].sort((first, second) =>
          first.name.localeCompare(second.name)
        )
      );
      setFormData(emptyForm);
      setMessage("User account created successfully");
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Unable to create user");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (userToDelete) => {
    const confirmed = window.confirm(`Delete ${userToDelete.name}'s account?`);

    if (!confirmed) {
      return;
    }

    setError("");
    setMessage("");
    setDeletingUserId(userToDelete._id);

    try {
      await api.delete(`/users/${userToDelete._id}`);
      setUsers((current) => current.filter((user) => user._id !== userToDelete._id));
      setMessage("User account deleted successfully");
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Unable to delete user");
    } finally {
      setDeletingUserId("");
    }
  };

  return (
    <main className="page">
      <section className="page-header">
        <div>
          <h1>User Management</h1>
          <p>Create student, tutor, and administrator accounts.</p>
        </div>
      </section>

      <section className="management-layout">
        <form className="form admin-form" onSubmit={handleSubmit}>
          <h2>Create User</h2>
          <label>
            Name
            <input name="name" value={formData.name} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Temporary Password
            <input
              minLength="8"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Role
            <select name="role" value={formData.role} onChange={handleChange} required>
              <option value="student">Student</option>
              <option value="tutor">Tutor</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          {message && <p className="success-text">{message}</p>}
          {error && <p className="error-text">{error}</p>}
          <button className="button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create User"}
          </button>
        </form>

        <section className="user-list" aria-live="polite">
          <h2>Existing Users</h2>
          {isLoading ? (
            <p className="status-inline">Loading users...</p>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className="role-pill">{user.role}</span>
                      </td>
                      <td>
                        <button
                          className="button danger table-button"
                          type="button"
                          disabled={user._id === getUserId(currentUser) || deletingUserId === user._id}
                          onClick={() => handleDelete(user)}
                        >
                          {deletingUserId === user._id ? "Deleting..." : "Delete"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </section>
    </main>
  );
};

export default UserManagement;
