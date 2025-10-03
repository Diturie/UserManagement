import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { User } from '../types/User';

const UserDetails: React.FC = () => {
  // Get "id" from route params
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // State for user data, loading, and error handling
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch user details whenever "id" changes
  useEffect(() => {
    const loadUser = async () => {
      try {
        setLoading(true);

        // Call placeholder API for user details
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!res.ok) throw new Error('Failed to fetch user details');

        const data = await res.json();
        setUser(data);
      } catch (err) {
        // Handle errors (convert to readable message)
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    if (id) loadUser();
  }, [id]);

  // Show loading spinner while fetching
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Show error alert if something went wrong
  if (error) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger" role="alert">
          <h4 className="alert-heading">Error!</h4>
          <p>{error}</p>
          <hr />
          <button className="btn btn-outline-danger" onClick={() => navigate('/')}>
            <i className="bi bi-arrow-left me-2"></i>
            Back to Users
          </button>
        </div>
      </div>
    );
  }

  // If no user is found, display warning
  if (!user) {
    return (
      <div className="container py-4">
        <div className="alert alert-warning" role="alert">
          <h4 className="alert-heading">User Not Found</h4>
          <p>The requested user could not be found.</p>
          <hr />
          <button className="btn btn-outline-warning" onClick={() => navigate('/')}>
            <i className="bi bi-arrow-left me-2"></i>
            Back to Users
          </button>
        </div>
      </div>
    );
  }

  // Main layout for user details
  return (
    <div 
      className="container py-4" 
      style={{ 
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        minHeight: '100vh'
      }}
    >
      <div className="row">
        <div className="col-12">

          {/* Back button (custom hover styles applied inline) */}
          <div className="mb-4">
            <button 
              className="btn fw-semibold"
              onClick={() => navigate('/')}
              style={{
                background: 'rgba(255,255,255,0.8)',
                border: '1px solid #bdc3c7',
                borderRadius: '8px',
                padding: '10px 20px',
                color: '#2c3e50',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#3498db';
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.borderColor = '#3498db';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.8)';
                e.currentTarget.style.color = '#2c3e50';
                e.currentTarget.style.borderColor = '#bdc3c7';
              }}
            >
              <i className="bi bi-arrow-left me-2"></i>
              Back to Users
            </button>
          </div>

          {/* User header card */}
          <div 
            className="card mb-4 border-0"
            style={{
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '12px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              border: '1px solid rgba(189, 195, 199, 0.2)'
            }}
          >
            <div className="card-body p-4">
              <div className="row align-items-center">
                <div className="col-auto">
                  {/* User initials avatar */}
                  <div 
                    className="rounded-circle d-flex align-items-center justify-content-center" 
                    style={{ 
                      width: '80px', 
                      height: '80px',
                      background: '#3498db',
                      boxShadow: '0 4px 15px rgba(52, 152, 219, 0.3)'
                    }}
                  >
                    <span className="text-white fw-bold fs-3">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                </div>
                <div className="col">
                  <h1 className="h2 mb-1 fw-bold" style={{ color: '#2c3e50' }}>{user.name}</h1>
                  <div 
                    className="badge" 
                    style={{
                      background: '#ecf0f1',
                      color: '#7f8c8d',
                      borderRadius: '20px',
                      padding: '6px 12px',
                      fontSize: '14px'
                    }}
                  >
                    @{user.username}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Info sections grid */}
          <div className="row g-4">

            {/* Contact info card */}
            <div className="col-lg-6">
              <div 
                className="card h-100 border-0" 
                style={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  borderRadius: '12px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  border: '1px solid rgba(189, 195, 199, 0.2)'
                }}
              >
                <div 
                  className="card-header border-0"
                  style={{
                    background: '#3498db',
                    borderRadius: '12px 12px 0 0',
                    padding: '15px 20px'
                  }}
                >
                  <h5 className="card-title mb-0 text-white fw-semibold">
                    <i className="bi bi-person-lines-fill me-2"></i>
                    Contact Information
                  </h5>
                </div>
                <div className="card-body p-4">
                  {/* Email */}
                  <div className="mb-3 d-flex align-items-center">
                    <i className="bi bi-envelope me-3 text-primary"></i>
                    <div>
                      <div className="fw-semibold">Email</div>
                      <a href={`mailto:${user.email}`} className="text-decoration-none">{user.email}</a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="mb-3 d-flex align-items-center">
                    <i className="bi bi-telephone me-3 text-primary"></i>
                    <div>
                      <div className="fw-semibold">Phone</div>
                      <a href={`tel:${user.phone}`} className="text-decoration-none">{user.phone}</a>
                    </div>
                  </div>

                  {/* Website */}
                  <div className="mb-3 d-flex align-items-center">
                    <i className="bi bi-globe me-3 text-primary"></i>
                    <div>
                      <div className="fw-semibold">Website</div>
                      <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer" className="text-decoration-none">{user.website}</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Address info card */}
            <div className="col-lg-6">
              <div className="card h-100">
                <div className="card-header">
                  <h5 className="card-title mb-0">
                    <i className="bi bi-geo-alt-fill me-2"></i>
                    Address
                  </h5>
                </div>
                <div className="card-body">
                  <div className="mb-3 d-flex align-items-start">
                    <i className="bi bi-house me-3 text-primary"></i>
                    <div>
                      <div className="fw-semibold">Street</div>
                      <div>{user.address.street}</div>
                      <div>{user.address.suite}</div>
                    </div>
                  </div>

                  <div className="mb-3 d-flex align-items-center">
                    <i className="bi bi-building me-3 text-primary"></i>
                    <div>
                      <div className="fw-semibold">City</div>
                      <div>{user.address.city}</div>
                    </div>
                  </div>

                  <div className="mb-3 d-flex align-items-center">
                    <i className="bi bi-mailbox me-3 text-primary"></i>
                    <div>
                      <div className="fw-semibold">Zip Code</div>
                      <div>{user.address.zipcode}</div>
                    </div>
                  </div>

                  <div className="mb-3 d-flex align-items-center">
                    <i className="bi bi-geo me-3 text-primary"></i>
                    <div>
                      <div className="fw-semibold">Coordinates</div>
                      <div className="small text-muted">
                        Lat: {user.address.geo.lat}, Lng: {user.address.geo.lng}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Company info card */}
            <div className="col-12">
              <div className="card">
                <div className="card-header">
                  <h5 className="card-title mb-0">
                    <i className="bi bi-building me-2"></i>
                    Company Information
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row">
                    <div className="col-md-4">
                      <div className="fw-semibold">Company Name</div>
                      <div>{user.company.name}</div>
                    </div>
                    <div className="col-md-4">
                      <div className="fw-semibold">Catch Phrase</div>
                      <div className="fst-italic">"{user.company.catchPhrase}"</div>
                    </div>
                    <div className="col-md-4">
                      <div className="fw-semibold">Business</div>
                      <div>{user.company.bs}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>{/* end grid */}
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
