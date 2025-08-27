
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import "../../styles/auth/Login.css"

// const roles = [
//   { name: 'Admin', icon: '🧑‍💼' },
//   { name: 'Warehouse Manager', icon: '🏢' },
//   { name: 'Delivery Staff', icon: '🚚' },
//   { name: 'User', icon: '👤' }, // ✅ Added User role
// ];

// function LoginPage() {
//   const [selectedRole, setSelectedRole] = useState(null);
//   const [isRegistering, setIsRegistering] = useState(false);
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: '',
//     confirmPassword: '',
//     employment: ''
//   });

//   const navigate = useNavigate();

//   const handleLoginClick = (role) => {
//     setFormData((prev) => ({
//       ...prev,
//       employment: role,
//     }));
//     setSelectedRole(role);
//   };

//   const handleInputChange = (e) => {
//     setFormData((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const body = {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(formData)
//     };

//     if (isRegistering) {
//       if (formData.password !== formData.confirmPassword) {
//         alert("Passwords do not match!");
//         return;
//       }

//       alert(
//         `Registering ${formData.name} as ${selectedRole} with email: ${formData.email}`
//       );

//       try {
//         const fetching = await fetch("http://localhost:3000/authentication/signup", body);
//         const response = await fetching.json();
//         console.log(response);
//       } catch (error) {
//         console.error("Registration error:", error);
//       }

//     } else {
//       alert(
//         `Logging in as ${selectedRole} with email: ${formData.email}`
//       );

//       try {
//         const fetching = await fetch("http://localhost:3000/authentication/login", body);
//         const response = await fetching.json();
//         console.log(response);

//         if (fetching.status === 201) {
//           if (selectedRole === 'Admin') navigate('/admin');
//           if (selectedRole === 'Warehouse Manager') navigate('/warehouse-dashboard');
//           if (selectedRole === 'Delivery Staff') navigate('/delivery');
//           if (selectedRole === 'User') navigate('/user'); // ✅ Added redirect
//         }
//       } catch (error) {
//         console.error("Login error:", error);
//       }
//     }
//   };

//   return (
//     <div className="container">
//       <h1 className="title">Logistics Management System</h1>

//       {!selectedRole ? (
//         <div className="card-container">
//           {roles.map((role) => (
//             <div className="role-card" key={role.name}>
//               <div className="icon">{role.icon}</div>
//               <h2>{role.name}</h2>
//               <button onClick={() => handleLoginClick(role.name)}>
//                 Login as {role.name}
//               </button>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <form className="login-form" onSubmit={handleSubmit}>
//           <h2>{isRegistering ? 'Register' : 'Login'} as {selectedRole}</h2>

//           {isRegistering && (
//             <input
//               type="text"
//               name="name"
//               placeholder="Full Name"
//               required
//               value={formData.name}
//               onChange={handleInputChange}
//             />
//           )}

//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             required
//             value={formData.email}
//             onChange={handleInputChange}
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             required
//             value={formData.password}
//             onChange={handleInputChange}
//           />

//           {isRegistering && (
//             <input
//               type="password"
//               name="confirmPassword"
//               placeholder="Confirm Password"
//               required
//               value={formData.confirmPassword}
//               onChange={handleInputChange}
//             />
//           )}

//           <button type="submit">
//             {isRegistering ? 'Register' : 'Login'}
//           </button>

//           <button
//             type="button"
//             onClick={() => setIsRegistering(!isRegistering)}
//           >
//             {isRegistering ? 'Already have an account? Login' : 'New user? Register'}
//           </button>

//           <button
//             type="button"
//             className="back"
//             onClick={() => {
//               setSelectedRole(null);
//               setIsRegistering(false);
//             }}
//           >
//             Back
//           </button>
//         </form>
//       )}
//     </div>
//   );
// }

// export default LoginPage;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../LandingPage/Footer';

const roles = [
  { name: 'Admin', icon: '🧑‍💼' },
  { name: 'Warehouse Manager', icon: '🏢' },
  { name: 'Delivery Staff', icon: '🚚' },
  { name: 'User', icon: '👤' },
];

function LoginPage() {
  const [selectedRole, setSelectedRole] = useState(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    employment: ''
  });

  const navigate = useNavigate();

  const handleLoginClick = (role) => {
    setFormData((prev) => ({
      ...prev,
      employment: role,
    }));
    setSelectedRole(role);
  };

  const handleInputChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const body = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    };

    if (isRegistering) {
      if (formData.password !== formData.confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      alert(`Registering ${formData.name} as ${selectedRole} with email: ${formData.email}`);
      try {
        const fetching = await fetch("http://localhost:3000/authentication/signup", body);
        const response = await fetching.json();
        console.log(response);
      } catch (error) {
        console.error("Registration error:", error);
      }
    } else {
      alert(`Logging in as ${selectedRole} with email: ${formData.email}`);
      try {
        const fetching = await fetch("http://localhost:3000/authentication/login", body);
        const response = await fetching.json();
        console.log(response);

        if (fetching.status === 201) {
          if (selectedRole === 'Admin') navigate('/admin');
          if (selectedRole === 'Warehouse Manager') navigate('/warehouse-dashboard');
          if (selectedRole === 'Delivery Staff') navigate('/delivery');
          if (selectedRole === 'User') navigate('/user');
        }
      } catch (error) {
        console.error("Login error:", error);
      }
    }
  };

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4 fw-bold text-primary">🚀 Logistics Management System</h1>

      {!selectedRole ? (
        <div className="row justify-content-center">
          {roles.map((role) => (
            <div className="col-md-3 mb-4" key={role.name}>
              <div className="card shadow h-100 text-center border-0">
                <div className="card-body">
                  <div className="display-4">{role.icon}</div>
                  <h5 className="card-title mt-2">{role.name}</h5>
                  <button
                    className="btn btn-primary w-100 mt-3"
                    onClick={() => handleLoginClick(role.name)}
                  >
                    Login as {role.name}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow border-0">
              <div className="card-body p-4">
                <h3 className="text-center mb-4">
                  {isRegistering ? 'Register' : 'Login'} as <span className="text-primary">{selectedRole}</span>
                </h3>

                <form onSubmit={handleSubmit}>
                  {isRegistering && (
                    <div className="mb-3">
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Full Name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                      />
                    </div>
                  )}

                  <div className="mb-3">
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Password"
                      required
                      value={formData.password}
                      onChange={handleInputChange}
                    />
                  </div>

                  {isRegistering && (
                    <div className="mb-3">
                      <input
                        type="password"
                        name="confirmPassword"
                        className="form-control"
                        placeholder="Confirm Password"
                        required
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                      />
                    </div>
                  )}

                  <button type="submit" className="btn btn-success w-100 mb-2">
                    {isRegistering ? 'Register' : 'Login'}
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-primary w-100 mb-2"
                    onClick={() => setIsRegistering(!isRegistering)}
                  >
                    {isRegistering ? 'Already have an account? Login' : 'New user? Register'}
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-secondary w-100"
                    onClick={() => {
                      setSelectedRole(null);
                      setIsRegistering(false);
                    }}
                  >
                    Back
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
      <Footer/>
    </div>
    
  );
}

export default LoginPage;
