import { useEffect } from 'react'
import { useApp } from '../context/AppContext'
import './Notifications.css'

const typeIcons = {
  like: '❤️',
  comment: '💬',
  friend: '👤',
  message: '✉️',
}

export default function Notifications() {
  const { notifications, markNotificationsRead, acceptFriendRequest } = useApp()

  useEffect(() => {
    markNotificationsRead()
  }, [markNotificationsRead])

  return (
    <div className="notifications-page">
      <h1 className="page-title">Notifications</h1>
      {notifications.length === 0 ? (
        <div className="empty-state card">
          <p>No notifications yet</p>
        </div>
      ) : (
        <div className="notifications-list">
          {notifications.map((notif) => (
            <div key={notif.id} className={`notif-card card ${notif.read ? '' : 'unread'}`}>
              <span className="notif-icon">{typeIcons[notif.type]}</span>
              <img src={notif.avatar} alt={notif.user} className="notif-avatar" />
              <div className="notif-content">
                <p>
                  <strong>{notif.user}</strong> {notif.text}
                </p>
                <span className="notif-time">{notif.time}</span>
              </div>
              {notif.type === 'friend' && (
                <div className="notif-actions">
                  <button type="button" className="accept-btn" onClick={() => acceptFriendRequest(notif.id)}>
                    Accept
                  </button>
                  <button type="button" className="decline-btn">Decline</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
