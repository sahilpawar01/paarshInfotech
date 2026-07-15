import { useState } from 'react'
import { useApp } from '../context/AppContext'
import './PostCard.css'

export default function PostCard({ post }) {
  const { toggleLike, addComment, sharePost } = useApp()
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [shared, setShared] = useState(false)

  const handleComment = (e) => {
    e.preventDefault()
    if (!commentText.trim()) return
    addComment(post.id, commentText.trim())
    setCommentText('')
    setShowComments(true)
  }

  const handleShare = () => {
    sharePost(post.id)
    setShared(true)
    setTimeout(() => setShared(false), 2000)
  }

  return (
    <article className="post-card card">
      <header className="post-header">
        <img src={post.authorAvatar} alt={post.authorName} className="avatar" />
        <div>
          <h3>{post.authorName}</h3>
          <span className="post-time">{post.timestamp}</span>
        </div>
      </header>

      <p className="post-content">{post.content}</p>

      {post.image && (
        <img src={post.image} alt="Post" className="post-media" />
      )}

      {post.video && (
        <video src={post.video} controls className="post-media" />
      )}

      <div className="post-stats">
        <span>{post.likes} likes</span>
        <span>{post.comments.length} comments · {post.shares} shares</span>
      </div>

      <div className="post-actions">
        <button
          type="button"
          className={`action-btn ${post.liked ? 'liked' : ''}`}
          onClick={() => toggleLike(post.id)}
        >
          {post.liked ? '❤️' : '🤍'} Like
        </button>
        <button
          type="button"
          className="action-btn"
          onClick={() => setShowComments(!showComments)}
        >
          💬 Comment
        </button>
        <button type="button" className="action-btn" onClick={handleShare}>
          {shared ? '✅ Shared!' : '🔗 Share'}
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          {post.comments.map((c) => (
            <div key={c.id} className="comment">
              <strong>{c.author}</strong> {c.text}
            </div>
          ))}
          <form onSubmit={handleComment} className="comment-form">
            <input
              type="text"
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
    </article>
  )
}
