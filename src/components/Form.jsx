import React, { useState,useEffect } from 'react';

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    email: ""
  });


  const [status, setStatus] = useState('idle'); 
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  useEffect(() => {
    let timer;
    if (Object.keys(errors).length > 0) {
       timer = setTimeout(() => {
        setErrors({});
      }, 3500)}

    return () => clearTimeout(timer);
    
  }, [errors]);

 const handleChecks = (formData) =>{
    console.log("Validating data:", formData);
    let isValid = true;
    let message = "";
    const nameRegex = /^[a-zA-Z\s]+$/;
    const phoneRegex = /^\+?[0-9]{7,15}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.name.trim() || !nameRegex.test(formData.name)) {
        isValid = false;
        message = "Please enter your name (letters and spaces only).";
        setErrors({ name: message });
    }
    if (!formData.phoneNumber.trim() || !phoneRegex.test(formData.phoneNumber)) {
        isValid = false;
        message = "Please enter a valid phone number (e.g., +123456789).";
        setErrors({ phoneNumber: message });
    }
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
        isValid = false;
        message = "Please enter a valid email address (e.g., name@example.com).";
        setErrors({ email: message });
    }
    return { isValid, message };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    const { isValid, message } = handleChecks(formData);
    if (!isValid) {
      setStatus('error');
      return;
    }

    try {
      
      const res = await fetch('http://localhost:3000/api/data', { 
         method: 'POST', body: JSON.stringify(formData) ,headers: {
    'Content-Type': 'application/json', 
  },
      });
      const data = await res.json();
      console.log("Data sent to Express:", formData);
      
      if (data.status === "success" || res.ok) {
        setStatus('success');
        setFormData({ name: "", phoneNumber: "", email: "" });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };
  const notifySuccess = () => {
   let message = "Data saved successfully!";
   setTimeout(() => {
      setStatus('idle');
   }, 3500);
   return message;

  }
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Us</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
            {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Phone Number</label>
          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
            {errors.phoneNumber && <p className="text-red-600 text-sm mt-1">{errors.phoneNumber}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
            {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
        </div>

        <button
          type="submit"
          disabled={status === 'loading'}
          className={`w-full py-2 px-4 rounded-md text-white font-semibold transition-colors ${
            status === 'loading' ? 'bg-gray-400' : 'bg-indigo-600 hover:bg-indigo-700'
          }`}
        >
          {status === 'loading' ? 'Sending...' : 'Submit'}
        </button>

        {status === 'success' && (
          <p className="text-green-600 text-sm text-center mt-2">{notifySuccess()}</p>
        )}
      </form>
    </div>
  );
};

export default Form;