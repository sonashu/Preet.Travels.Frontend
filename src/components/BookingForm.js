'use client';

import React, { useState, useEffect, useRef } from 'react';

// Client-side secure canvas captcha component
function CaptchaCanvas({ code, onRefresh }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add some random noise lines
    ctx.strokeStyle = '#cccccc';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.stroke();
    }

    // Draw text
    ctx.font = 'bold 20px "Golos Text", sans-serif';
    ctx.fillStyle = '#333333';
    ctx.textBaseline = 'middle';
    
    // Center text with spacing
    const chars = code.split('');
    const charSpacing = canvas.width / (chars.length + 1);
    chars.forEach((char, index) => {
      ctx.save();
      const x = charSpacing * (index + 1);
      const y = canvas.height / 2 + (Math.random() * 6 - 3);
      ctx.translate(x, y);
      const angle = (Math.random() * 30 - 15) * Math.PI / 180;
      ctx.rotate(angle);
      ctx.fillText(char, -7, 0);
      ctx.restore();
    });
  }, [code]);

  return (
    <div 
      style={{ display: 'inline-block', position: 'relative', cursor: 'pointer' }} 
      onClick={onRefresh} 
      title="Click to refresh captcha"
    >
      <canvas ref={canvasRef} width="80" height="38" style={{ float: 'left', marginRight: '5px', borderRadius: '4px', border: '1px solid #ccc' }} />
    </div>
  );
}

export default function BookingForm({ tourName }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    address: '',
    pickup: '',
    adults: '',
    children: '',
    remarks: '',
    captchaInput: ''
  });

  const [captchaCode, setCaptchaCode] = useState('');

  // Generate a random 3-letter uppercase captcha code
  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Excluded confusing chars like O, I, 1, 0
    let code = '';
    for (let i = 0; i < 3; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(code);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validations
    if (!formData.name.trim()) {
      alert('Please enter Name');
      return;
    }
    if (!formData.email.trim()) {
      alert('Please enter Email ID');
      return;
    }
    // Simple email regex
    const emailFilter = /^([\w-]+(?:\.[\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/i;
    if (!emailFilter.test(formData.email.trim())) {
      alert('Please enter the correct Email');
      return;
    }
    if (!formData.mobile.trim()) {
      alert('Please enter Mobile No.');
      return;
    }
    if (!formData.address.trim()) {
      alert('Please enter Address/City');
      return;
    }
    if (!formData.pickup) {
      alert('Please enter Date of Travel');
      return;
    }
    if (!formData.adults.trim()) {
      alert('Please enter the Adults');
      return;
    }
    if (formData.captchaInput.toUpperCase().trim() !== captchaCode) {
      alert('Please enter the correct Characters Shown in Image');
      return;
    }

    // Submission Success
    alert(`Thank you! Your booking request for "${tourName}" has been submitted successfully. We will contact you shortly.`);
    
    // Reset Form
    setFormData({
      name: '',
      email: '',
      mobile: '',
      address: '',
      pickup: '',
      adults: '',
      children: '',
      remarks: '',
      captchaInput: ''
    });
    generateCaptcha();
  };

  return (
    <div className="comment-one">
      <div className="comment-form">
        <h3 className="comment-form__title">Book {tourName}</h3>
        <form id="contact_form" name="contact_form" className="" onSubmit={handleSubmit}>
          <div className="row">
            <input type="hidden" name="Tour" value={tourName} />
            
            <div className="col-sm-6">
              <div className="mb-3">
                <input 
                  type="text" 
                  name="name" 
                  className="form-control" 
                  placeholder="Name *" 
                  value={formData.name} 
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className="col-sm-6">
              <div className="mb-3">
                <input 
                  type="email" 
                  name="email" 
                  className="form-control" 
                  placeholder="Email *" 
                  value={formData.email} 
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className="col-sm-6">
              <div className="mb-3">
                <input 
                  type="text" 
                  name="mobile" 
                  className="form-control" 
                  placeholder="Mobile *" 
                  value={formData.mobile} 
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className="col-sm-6">
              <div className="mb-3">
                <input 
                  type="text" 
                  name="address" 
                  className="form-control" 
                  placeholder="Address/City *" 
                  value={formData.address} 
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className="col-sm-6">
              <div className="mb-3">
                <input 
                  type="date" 
                  name="pickup" 
                  className="form-control" 
                  placeholder="Pick-Up Date *" 
                  value={formData.pickup} 
                  onChange={handleChange}
                  required 
                  style={{ height: '54px' }}
                />
              </div>
            </div>

            <div className="col-sm-3">
              <div className="mb-3">
                <input 
                  type="number" 
                  min="1"
                  name="adults" 
                  className="form-control" 
                  placeholder="Adults *" 
                  value={formData.adults} 
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className="col-sm-3">
              <div className="mb-3">
                <input 
                  type="number" 
                  min="0"
                  name="children" 
                  className="form-control" 
                  placeholder="Children" 
                  value={formData.children} 
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="col-12">
              <div className="mb-3">
                <textarea 
                  name="remarks" 
                  className="form-control required" 
                  rows="5" 
                  placeholder="Enter Message" 
                  value={formData.remarks} 
                  onChange={handleChange}
                ></textarea>
              </div>
            </div>

            <div className="col-sm-6 mt-2 d-flex align-items-center">
              <CaptchaCanvas code={captchaCode} onRefresh={generateCaptcha} />
              <input 
                type="text" 
                placeholder="Enter Code" 
                className="form-control" 
                name="captchaInput" 
                value={formData.captchaInput} 
                onChange={handleChange}
                maxLength="3" 
                style={{ width: '125px', padding: '10px 20px', height: '38px', marginLeft: '5px' }}
                required
              />
            </div>

            <div className="col-sm-6 mt-2 text-right">
              <button type="submit" className="theme-btn btn-style-one" style={{ height: '48px', padding: '0 30px' }}>
                <span className="btn-title">Submit</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
