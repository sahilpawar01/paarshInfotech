import { createContext, useContext, useState, useCallback } from 'react'
import {
  currentUser as defaultUser,
  initialPosts,
  initialConversations,
  initialNotifications,
} from '../data/mockData'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [user, setUser] = useState(defaultUser)
  const [posts, setPosts] = useState(initialPosts)
  const [conversations, setConversations] = useState(initialConversations)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [loggedIn, setLoggedIn] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  const unreadCount = notifications.filter((n) => !n.read).length

  const toggleLike = useCallback((postId) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p,
      ),
    )
  }, [])

  const addComment = useCallback((postId, text) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                { id: `c${Date.now()}`, author: user.name, text },
              ],
            }
          : p,
      ),
    )
  }, [user.name])

  const sharePost = useCallback((postId) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, shares: p.shares + 1 } : p)),
    )
  }, [])

  const createPost = useCallback(({ content, image, video }) => {
    const newPost = {
      id: `p${Date.now()}`,
      authorId: user.id,
      authorName: user.name,
      authorAvatar: user.avatar,
      content,
      image: image || null,
      video: video || null,
      likes: 0,
      liked: false,
      comments: [],
      shares: 0,
      timestamp: 'Just now',
    }
    setPosts((prev) => [newPost, ...prev])
  }, [user])

  const updateProfile = useCallback((updates) => {
    setUser((prev) => ({ ...prev, ...updates }))
  }, [])

  const sendMessage = useCallback((convId, text) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? {
              ...c,
              messages: [
                ...c.messages,
                {
                  id: `m${Date.now()}`,
                  senderId: user.id,
                  text,
                  time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                },
              ],
            }
          : c,
      ),
    )
  }, [user.id])

  const markNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  const acceptFriendRequest = useCallback((notifId) => {
    setNotifications((prev) => prev.filter((n) => n.id !== notifId))
  }, [])

  const logout = useCallback(() => {
    setLoggedIn(false)
  }, [])

  const login = useCallback(() => {
    setLoggedIn(true)
  }, [])

  const filteredPosts = searchQuery.trim()
    ? posts.filter(
        (p) =>
          p.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.authorName.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : posts

  return (
    <AppContext.Provider
      value={{
        user,
        posts,
        filteredPosts,
        conversations,
        notifications,
        unreadCount,
        loggedIn,
        searchQuery,
        setSearchQuery,
        toggleLike,
        addComment,
        sharePost,
        createPost,
        updateProfile,
        sendMessage,
        markNotificationsRead,
        acceptFriendRequest,
        logout,
        login,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
