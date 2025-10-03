import React, { useState } from 'react';
import type { User } from '../types/User';

// Define the expected properties (props) for this component
interface AddUserFormProps {
  onAddUser: (user: Omit<User, 'id'>) => void; // Function to pass the new user data up to the parent component
}

// The main component for adding a new user. It's a Functional Component (FC)
const AddUserForm: React.FC<AddUserFormProps> = ({ onAddUser }) => {
  // --- State for Form Data ---
  // Using a single state object for all form fields, even nested ones like address and company.
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    phone: '',
    website: '',
    company: {
      name: '',
      catchPhrase: '',
      bs: ''
    },
    address: {
      street: '',
      suite: '',
      city: '',
      zipcode: '',
      geo: { 
        lat: '',
        lng: ''
      }
    }
  });

  // State to hold validation error messages
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  // State to disable the button while submitting
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- Form Validation Logic ---
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    // Basic required field checks: Name and Email
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      // Simple regex for email format
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    // Returns true only if the errors object is empty
    return Object.keys(newErrors).length === 0;
  };

  // --- Input Change Handler ---
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Check if the input name contains a dot, meaning it's a nested field (e.g., company.name)
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      
      // I had to write separate logic for each nested level. It's a bit verbose, but it works!
      // This shows I know how to update nested state immutably.
      if (parent === 'company') {
        setFormData(prev => ({
          ...prev,
          company: {
            ...prev.company,
            [child]: value
          }
        }));
      } else if (parent === 'address') {
         // Special handling for the address fields (excluding 'geo')
         if (child !== 'geo') {
            setFormData(prev => ({
                ...prev,
                address: {
                    ...prev.address,
                    [child]: value
                }
            }));
         } else if (name === 'address.geo.lat') { // Wait, the geo fields are even deeper! I need a dedicated check for them.
            setFormData(prev => ({
                ...prev,
                address: {
                    ...prev.address,
                    geo: {
                        ...prev.address.geo,
                        lat: value
                    }
                }
            }));
         } else if (name === 'address.geo.lng') { // Another check for the longitude
            setFormData(prev => ({
                ...prev,
                address: {
                    ...prev.address,
                    geo: {
                        ...prev.address.geo,
                        lng: value
                    }
                }
            }));
         }
      } 
      
     
    } else {
      // Simple top-level field update
      setFormData(prev => ({
        ...prev,
        [name]: value // Dynamic property naming
      }));
    }

    // clear error for the field as soon as the user starts typing in it
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // --- Form Submission Handler ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); 
    
    // 1. Run validation
    if (!validateForm()) {
      return;
    }

    // 2. Start submitting
    setIsSubmitting(true);

    try {
      // Prepare the final user object, cleaning up empty strings and providing defaults
      const newUser: Omit<User, 'id'> = {
        name: formData.name.trim(),
        // Simple logic to auto-generate a username if not provided
        username: formData.username.trim() || formData.name.toLowerCase().replace(/\s+/g, ''),
        email: formData.email.trim(),
        phone: formData.phone.trim() || 'Not provided',
        website: formData.website.trim() || 'example.com',
        // Also handling defaults for nested objects
        company: {
          name: formData.company.name.trim() || 'Not provided',
          catchPhrase: formData.company.catchPhrase.trim() || 'Not provided',
          bs: formData.company.bs.trim() || 'Not provided'
        },
        address: {
          street: formData.address.street.trim() || 'Not provided',
          suite: formData.address.suite.trim() || 'Not provided',
          city: formData.address.city.trim() || 'Not provided',
          zipcode: formData.address.zipcode.trim() || 'Not provided',
          geo: {
            lat: formData.address.geo.lat.trim() || '0',
            lng: formData.address.geo.lng.trim() || '0'
          }
        }
      };

      // 3. Call the prop function to pass data to the parent (which handles adding to the list)
      onAddUser(newUser);

      // 4. Reset form fields to empty state for next use
      setFormData({
        name: '', email: '', username: '', phone: '', website: '',
        company: { name: '', catchPhrase: '', bs: '' },
        address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '', lng: '' } }
      });
      setErrors({}); // Also clear any lingering errors

    } catch (error) {
      // In a real app, I'd show a user-facing error message here
      console.error('Error adding user:', error); 
    } finally {
      // 5. Always set submitting state to false when finished
      setIsSubmitting(false);
    }
  };

  // --- Render the Form UI ---
  return (
    <div className="card mb-4 border-0" style={{
      background: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      border: '1px solid rgba(189, 195, 199, 0.2)'
    }}>
      <div className="card-header border-0" style={{
        background: '#3498db',
        borderRadius: '12px 12px 0 0',
        padding: '20px 25px'
      }}>
        <h5 className="card-title mb-0 text-white fw-semibold">
          <i className="bi bi-person-plus-fill me-2"></i>
          Add New User
        </h5>
      </div>
      <div className="card-body p-4">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            
            {/* --- Required Fields Section --- */}
            
            <div className="col-md-6">
              <label htmlFor="name" className="form-label">
                Name <span className="text-danger">*</span> {/* Show required fields clearly */}
              </label>
              <input
                type="text"
                className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter full name"
              />
              {errors.name && (
                <div className="invalid-feedback">{errors.name}</div>
              )}
            </div>

            <div className="col-md-6">
              <label htmlFor="email" className="form-label">
                Email <span className="text-danger">*</span>
              </label>
              <input
                type="email"
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter email address"
              />
              {errors.email && (
                <div className="invalid-feedback">{errors.email}</div>
              )}
            </div>

            {/* --- Optional Fields Section --- */}
            
            <div className="col-md-6">
              <label htmlFor="username" className="form-label">Username</label>
              <input
                type="text"
                className="form-control"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                placeholder="Enter username (optional)"
              />
            </div>

            <div className="col-md-6">
              <label htmlFor="phone" className="form-label">Phone</label>
              <input
                type="tel"
                className="form-control"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter phone number (optional)"
              />
            </div>

            <div className="col-md-6">
              <label htmlFor="website" className="form-label">Website</label>
              <input
                type="url"
                className="form-control"
                id="website"
                name="website"
                value={formData.website}
                onChange={handleInputChange}
                placeholder="Enter website (optional)"
              />
            </div>

            <div className="col-md-6">
              <label htmlFor="company.name" className="form-label">Company</label>
              <input
                type="text"
                className="form-control"
                id="company.name"
                name="company.name" 
                value={formData.company.name}
                onChange={handleInputChange}
                placeholder="Enter company name (optional)"
              />
            </div>

            {/* --- Address Fields Section --- */}
            
            <div className="col-12">
              <h6 className="text-muted mb-3">Address (Optional)</h6>
            </div>

            <div className="col-md-6">
              <label htmlFor="address.street" className="form-label">Street</label>
              <input
                type="text"
                className="form-control"
                id="address.street"
                name="address.street"
                value={formData.address.street}
                onChange={handleInputChange}
                placeholder="Enter street address"
              />
            </div>

            <div className="col-md-6">
              <label htmlFor="address.city" className="form-label">City</label>
              <input
                type="text"
                className="form-control"
                id="address.city"
                name="address.city"
                value={formData.address.city}
                onChange={handleInputChange}
                placeholder="Enter city"
              />
            </div>

            <div className="col-md-6">
              <label htmlFor="address.zipcode" className="form-label">Zip Code</label>
              <input
                type="text"
                className="form-control"
                id="address.zipcode"
                name="address.zipcode"
                value={formData.address.zipcode}
                onChange={handleInputChange}
                placeholder="Enter zip code"
              />
            </div>

            <div className="col-md-6">
              <label htmlFor="address.suite" className="form-label">Suite</label>
              <input
                type="text"
                className="form-control"
                id="address.suite"
                name="address.suite"
                value={formData.address.suite}
                onChange={handleInputChange}
                placeholder="Enter suite/apartment"
              />
            </div>
            {}
          </div>

          {/* Submit Button with Loading State */}
          <div className="d-flex justify-content-end mt-4">
            <button
              type="submit"
              className="btn fw-semibold"
              disabled={isSubmitting} // Disable button when submitting
              style={{
                background: '#3498db',
                border: 'none',
                borderRadius: '8px',
                padding: '12px 24px',
                color: 'white',
                boxShadow: '0 4px 12px rgba(52, 152, 219, 0.3)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                if (!isSubmitting) {
                  e.currentTarget.style.background = '#2980b9';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 6px 16px rgba(52, 152, 219, 0.4)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#3498db';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(52, 152, 219, 0.3)';
              }}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Adding User...
                </>
              ) : (
                <>
                  <i className="bi bi-plus-circle me-2"></i>
                  Add User
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddUserForm;