import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Contact() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.includes('@')) {
      newErrors.email = 'Enter a valid email';
    }

    if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    console.log('Form Submitted:', formData);

    setSubmitted(true);

    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  const inputStyle = {
    width: '100%',
    padding: '12px',
    marginTop: '6px',
    backgroundColor: '#112240',
    border: '1px solid #233554',
    borderRadius: '6px',
    color: '#ccd6f6',
    boxSizing: 'border-box'
  };

  const errorStyle = {
    color: 'red',
    fontSize: '13px',
    marginTop: '4px'
  };

  if (submitted) {
    return (
      <div style={{ padding: '60px', textAlign: 'center', color: '#64ffda' }}>
        <h2>Message Sent Successfully!</h2>
        <p>Redirecting to Home Page...</p>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: '60px',
        maxWidth: '600px',
        margin: '0 auto',
        color: '#ccd6f6'
      }}
    >
      <h1 style={{ color: '#64ffda' }}>Contact Us</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px' }}>
          <label>Name</label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={inputStyle}
          />

          {errors.name && (
            <p style={errorStyle}>{errors.name}</p>
          )}
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label>Email</label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
          />

          {errors.email && (
            <p style={errorStyle}>{errors.email}</p>
          )}
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label>Message</label>

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            style={{
              ...inputStyle,
              height: '120px'
            }}
          />

          {errors.message && (
            <p style={errorStyle}>{errors.message}</p>
          )}
        </div>

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#64ffda',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;