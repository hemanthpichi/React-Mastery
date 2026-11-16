import { useState } from 'react';

export default function AddProjectForm({ onAddProject }) {
  // 1. Single state object holding all form inputs
  const [formData, setFormData] = useState({
    title: '',
    version: '',
    isProd: false
  });
  const [error, setError] = useState('');

  // 2. Unified change handler for text inputs AND checkboxes
  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  }

  // 3. Form submission handler with validation
  function handleSubmit(event) {
    event.preventDefault(); // Prevents full browser page refresh!

    if (!formData.title.trim() || !formData.version.trim()) {
      setError('Both Project Title and Version are required.');
      return;
    }

    // Create the new project object and send it up to App.jsx
    onAddProject({
      id: `srv-${Date.now()}`,
      title: formData.title.trim(),
      version: formData.version.trim(),
      isProd: formData.isProd
    });

    // Reset form fields and clear error
    setFormData({ title: '', version: '', isProd: false });
    setError('');
  }

  return (
    <form onSubmit={handleSubmit} style={{ background: '#222', padding: '15px', borderRadius: '6px', marginBottom: '20px', border: '1px solid #333' }}>
      <h3 style={{ marginTop: 0 }}>➕ Register New Microservice</h3>
      
      {error && <p style={{ color: '#ff4444', fontSize: '13px', margin: '0 0 10px 0' }}>{error}</p>}

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          type="text"
          name="title"
          placeholder="Service Title (e.g., Auth API)"
          value={formData.title}
          onChange={handleChange}
          style={{ padding: '6px', background: '#333', color: '#fff', border: '1px solid #555', borderRadius: '4px' }}
        />

        <input
          type="text"
          name="version"
          placeholder="Version (e.g., 1.2.0)"
          value={formData.version}
          onChange={handleChange}
          style={{ padding: '6px', width: '130px', background: '#333', color: '#fff', border: '1px solid #555', borderRadius: '4px' }}
        />

        <label style={{ fontSize: '14px', display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            name="isProd"
            checked={formData.isProd}
            onChange={handleChange}
          />
          Production
        </label>

        <button type="submit" style={{ padding: '6px 12px', background: '#00adb5', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          Add Service
        </button>
      </div>
    </form>
  );
}
