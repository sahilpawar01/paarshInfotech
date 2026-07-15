import { useState } from 'react'
import { useApp } from '../context/AppContext'
import './CreatePost.css'

export default function CreatePost() {
  const { user, createPost } = useApp()
  const [content, setContent] = useState('')
  const [image, setImage] = useState('')
  const [video, setVideo] = useState('')
  const [showMedia, setShowMedia] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!content.trim()) return
    createPost({ content: content.trim(), image: image.trim(), video: video.trim() })
    setContent('')
    setImage('')
    setVideo('')
    setShowMedia(false)
  }

  return (
    <div className="create-post card">
      <div className="create-post-header">
        <img src={user.avatar} alt={user.name} className="avatar" />
        <form onSubmit={handleSubmit} className="create-post-form">
          <textarea
            placeholder={`What's on your mind, ${user.name.split(' ')[0]}?`}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={2}
          />
          {showMedia && (
            <div className="media-inputs">
              <input
                type="url"
                placeholder="Image URL (optional)"
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
              <input
                type="url"
                placeholder="Video URL (optional)"
                value={video}
                onChange={(e) => setVideo(e.target.value)}
              />
            </div>
          )}
          <div className="create-post-actions">
            <button type="button" className="media-btn" onClick={() => setShowMedia(!showMedia)}>
              📷 Photo / 🎬 Video
            </button>
            <button type="submit" className="post-btn" disabled={!content.trim()}>
              Post
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
