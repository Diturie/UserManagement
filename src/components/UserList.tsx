import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AddUserForm from './AddUserForm';
import type { User } from '../types/User'; 

// Component that shows a list of users from API
const UserList: React.FC = () => {
  const navigate = useNavigate();

  // save all users
  const [users, setUsers] = useState<User[]>([]);
  // loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // search and sorting
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'email'>('name');
  // show / hide add user form
  const [showAddForm, setShowAddForm] = useState(false);

  // run when component starts, get users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unexpected error');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // add user manually in state
  const handleAddUser = (newUserData: Omit<User, 'id'>) => {
    const newId = Date.now(); // simple unique id
    const newUser: User = { ...newUserData, id: newId };
    setUsers(prev => [newUser, ...prev]);
    setShowAddForm(false);
  };

  // filter and sort users every render
  const filteredAndSortedUsers = users
    .filter(u =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return a.email.localeCompare(b.email);
    });

  // show loading spinner
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // show error message
  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        <h4>Error!</h4>
        <p>{error}</p>
      </div>
    );
  }

  // main UI
  return (
    <div className="container-fluid py-4" style={{ 
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      minHeight: '100vh'
    }}>
      <div className="row">
        <div className="col-12">
          
          {/* page title and add button */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="h2 mb-0 fw-bold" style={{ color: '#2c3e50' }}>
              <i className="bi bi-people-fill me-2" style={{ color: '#3498db' }}></i>
              UserManager
            </h1>
            <button
              className="btn btn-lg fw-semibold"
              onClick={() => setShowAddForm(!showAddForm)}
              style={{
                background: '#3498db',
                border: 'none',
                borderRadius: '8px',
                padding: '12px 24px',
                color: 'white',
                boxShadow: '0 4px 12px rgba(52, 152, 219, 0.3)'
              }}
            >
              <i className="bi bi-plus-circle me-2"></i>
              {showAddForm ? 'Cancel' : 'Add New User'}
            </button>
          </div>

          {/* show add user form */}
          {showAddForm && (
            <AddUserForm onAddUser={handleAddUser} />
          )}

          {/* search + sort section */}
          <div className="row mb-4">
            <div className="col-md-6">
              <div className="input-group" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                <span className="input-group-text" style={{ background: '#ecf0f1', border: '1px solid #bdc3c7' }}>
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ border: '1px solid #bdc3c7' }}
                />
              </div>
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'name' | 'email')}
                style={{ border: '1px solid #bdc3c7' }}
              >
                <option value="name">Sort by Name</option>
                <option value="email">Sort by Email</option>
              </select>
            </div>
            <div className="col-md-3">
              <div className="p-3" style={{
                background: 'rgba(255,255,255,0.7)',
                borderRadius: '8px',
                border: '1px solid rgba(189, 195, 199, 0.3)'
              }}>
                Showing {filteredAndSortedUsers.length} of {users.length} users
              </div>
            </div>
          </div>

          {/* show users in cards */}
          <div className="row g-4" style={{ minHeight: '500px' }}>
            {filteredAndSortedUsers.map((user) => (
              <div key={user.id} className="col-lg-4 col-md-6">
                <div 
                  className="card h-100 border-0" 
                  style={{ 
                    cursor: 'pointer',
                    background: 'rgba(255, 255, 255, 0.9)', 
                    borderRadius: '12px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                    border: '1px solid rgba(189, 195, 199, 0.2)'
                  }}
                  onClick={() => navigate(`/user/${user.id}`)}
                >
                  <div className="card-body p-4 d-flex flex-column">
                    <div className="d-flex align-items-start mb-3">
                      {/* avatar with initials */}
                      <div 
                        className="rounded-circle d-flex align-items-center justify-content-center me-3" 
                        style={{ width: '55px', height: '55px', background: '#3498db' }}
                      >
                        <span className="text-white fw-bold fs-5">
                          {user.name.split(' ').map(n => n[0]).join('')} 
                        </span>
                      </div>
                      <div className="flex-grow-1">
                        <h5 className="card-title mb-1 fw-semibold" style={{ color: '#2c3e50' }}>{user.name}</h5>
                        <small className="text-muted">@{user.username}</small>
                      </div>
                    </div>
                    
                    <div className="mb-3 flex-grow-1">
                      <div className="d-flex align-items-center mb-2 p-2" style={{ background: '#f8f9fa', borderRadius: '6px' }}>
                        <i className="bi bi-envelope me-2"></i>
                        <span className="small">{user.email}</span>
                      </div>
                      <div className="d-flex align-items-center p-2" style={{ background: '#f8f9fa', borderRadius: '6px' }}>
                        <i className="bi bi-building me-2"></i>
                        <span className="small">{user.company.name}</span>
                      </div>
                    </div>

                    <div className="text-center mt-auto">
                      <div className="btn btn-sm" style={{ background: '#3498db', color: 'white' }}>
                        <i className="bi bi-arrow-right me-1"></i>
                        View Details
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* if no users */}
          {filteredAndSortedUsers.length === 0 && (
            <div className="text-center py-5">
              <i className="bi bi-search display-1 text-muted"></i>
              <h3 className="mt-3">No users found</h3>
              <p className="text-muted">Try different search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserList;

