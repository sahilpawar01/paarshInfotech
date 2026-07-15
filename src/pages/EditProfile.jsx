import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import './Profile.css'

export default function EditProfile() {
  const { user, updateProfile } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: user.name,
    username: user.username,
    bio: user.bio,
    email: user.email,
    location: user.location,
    avatar: user.avatar,
    cover: user.cover,
  })

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    updateProfile(form)
    navigate('/profile')
  }

  return (
    <div className="edit-profile-page">
      <h1 className="page-title">Edit Profile</h1>
      <form onSubmit={handleSubmit} className="edit-form card">
        <label>
          Full Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Username
          <input name="username" value={form.username} onChange={handleChange} required />
        </label>
        <label>
          Bio
          <textarea name="bio" value={form.bio} onChange={handleChange} rows={3} />
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} />
        </label>
        <label>
          Location
          <input name="location" value={form.location} onChange={handleChange} />
        </label>
        <label>
          Profile Picture URL
          <input name="avatar" value={form.avatar} onChange={handleChange} />
        </label>
        <label>
          Cover Photo URL
          <input name="cover" value={form.cover} onChange={handleChange} />
        </label>
        <div className="form-actions">
          <button type="submit" className="save-btn">Save Changes</button>
          <a href="/profile" className="cancel-btn" onClick={(e) => { e.preventDefault(); navigate('/profile') }}>
            Cancel
          </a>
        </div>
      </form>
    </div>
  )
}
