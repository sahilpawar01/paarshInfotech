import { Link } from 'react-router-dom'
import PostCard from '../components/PostCard'
import { useApp } from '../context/AppContext'
import { friends } from '../data/mockData'
import './Profile.css'

export default function Profile() {
  const { user, posts } = useApp()
  const userPosts = posts.filter((p) => p.authorId === user.id)

  return (
    <div className="profile-page">
      <div className="profile-header card">
        <div className="cover-photo" style={{ backgroundImage: `url(${user.cover})` }} />
        <div className="profile-info">
          <img src={user.avatar} alt={user.name} className="profile-avatar" />
          <div className="profile-details">
            <h1>{user.name}</h1>
            <p className="username">{user.username}</p>
            <p className="bio">{user.bio}</p>
            <p className="location">{user.location}</p>
          </div>
          <Link to="/profile/edit" className="edit-profile-btn">
            Edit Profile
          </Link>
        </div>
      </div>

      <div className="profile-grid">
        <section className="profile-friends card">
          <h2>Friends ({friends.length})</h2>
          <div className="friends-grid">
            {friends.map((friend) => (
              <div key={friend.id} className="friend-item">
                <div className="friend-avatar-wrap">
                  <img src={friend.avatar} alt={friend.name} />
                  {friend.online && <span className="online-dot" />}
                </div>
                <span>{friend.name}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="profile-posts">
          <h2>Posts</h2>
          {userPosts.length === 0 ? (
            <div className="empty-state card">
              <p>No posts yet. Share something!</p>
            </div>
          ) : (
            userPosts.map((post) => <PostCard key={post.id} post={post} />)
          )}
        </section>
      </div>
    </div>
  )
}
