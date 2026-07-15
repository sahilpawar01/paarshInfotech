import { useApp } from '../context/AppContext'
import { friends } from '../data/mockData'
import './Friends.css'

export default function Friends() {
  const { searchQuery } = useApp()

  const filtered = searchQuery.trim()
    ? friends.filter((f) => f.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : friends

  return (
    <div className="friends-page">
      <h1 className="page-title">Friends</h1>
      {filtered.length === 0 ? (
        <div className="empty-state card">
          <p>No friends found matching &ldquo;{searchQuery}&rdquo;</p>
        </div>
      ) : (
        <div className="friends-list">
          {filtered.map((friend) => (
            <div key={friend.id} className="friend-card card">
              <div className="friend-card-avatar">
                <img src={friend.avatar} alt={friend.name} />
                {friend.online && <span className="online-dot" />}
              </div>
              <div className="friend-card-info">
                <h3>{friend.name}</h3>
                <span className={friend.online ? 'status online' : 'status'}>
                  {friend.online ? 'Online' : 'Offline'}
                </span>
              </div>
              <div className="friend-card-actions">
                <button type="button" className="msg-btn">Message</button>
                <button type="button" className="unfriend-btn">Unfriend</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
