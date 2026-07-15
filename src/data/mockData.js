export const currentUser = {
  id: 'u1',
  name: 'Alex Johnson',
  username: '@alexj',
  bio: 'Web developer | Coffee lover | Travel enthusiast',
  avatar: 'https://i.pravatar.cc/150?img=12',
  cover: 'https://picsum.photos/seed/cover1/1200/300',
  email: 'alex@example.com',
  location: 'San Francisco, CA',
}

export const friends = [
  { id: 'u2', name: 'Sarah Miller', avatar: 'https://i.pravatar.cc/150?img=5', online: true },
  { id: 'u3', name: 'James Wilson', avatar: 'https://i.pravatar.cc/150?img=8', online: false },
  { id: 'u4', name: 'Emily Davis', avatar: 'https://i.pravatar.cc/150?img=9', online: true },
  { id: 'u5', name: 'Michael Chen', avatar: 'https://i.pravatar.cc/150?img=11', online: true },
  { id: 'u6', name: 'Lisa Anderson', avatar: 'https://i.pravatar.cc/150?img=20', online: false },
  { id: 'u7', name: 'David Brown', avatar: 'https://i.pravatar.cc/150?img=15', online: true },
]

export const initialPosts = [
  {
    id: 'p1',
    authorId: 'u2',
    authorName: 'Sarah Miller',
    authorAvatar: 'https://i.pravatar.cc/150?img=5',
    content: 'Just finished an amazing hike at Yosemite! The views were absolutely breathtaking. 🏔️',
    image: 'https://picsum.photos/seed/yosemite/800/500',
    video: null,
    likes: 24,
    liked: false,
    comments: [
      { id: 'c1', author: 'Alex Johnson', text: 'Looks incredible! Wish I was there.' },
      { id: 'c2', author: 'James Wilson', text: 'Great shot Sarah!' },
    ],
    shares: 3,
    timestamp: '2 hours ago',
  },
  {
    id: 'p2',
    authorId: 'u3',
    authorName: 'James Wilson',
    authorAvatar: 'https://i.pravatar.cc/150?img=8',
    content: 'Check out this cool coding tutorial I made on React hooks!',
    image: null,
    video: 'https://www.w3schools.com/html/mov_bbb.mp4',
    likes: 18,
    liked: true,
    comments: [{ id: 'c3', author: 'Emily Davis', text: 'Very helpful, thanks!' }],
    shares: 7,
    timestamp: '5 hours ago',
  },
  {
    id: 'p3',
    authorId: 'u1',
    authorName: 'Alex Johnson',
    authorAvatar: 'https://i.pravatar.cc/150?img=12',
    content: 'Excited to start my new project! Building a social networking app with React. Who else is working on something cool?',
    image: null,
    video: null,
    likes: 12,
    liked: false,
    comments: [],
    shares: 1,
    timestamp: '1 day ago',
  },
  {
    id: 'p4',
    authorId: 'u4',
    authorName: 'Emily Davis',
    authorAvatar: 'https://i.pravatar.cc/150?img=9',
    content: 'Weekend brunch vibes ☕🥞',
    image: 'https://picsum.photos/seed/brunch/800/500',
    video: null,
    likes: 31,
    liked: false,
    comments: [{ id: 'c4', author: 'Lisa Anderson', text: 'That looks delicious!' }],
    shares: 2,
    timestamp: '1 day ago',
  },
]

export const bannerSlides = [
  {
    id: 'b1',
    title: 'Welcome to ConnectHub!',
    subtitle: 'Share moments, connect with friends, and discover trending topics.',
    image: 'https://picsum.photos/seed/banner1/1200/400',
  },
  {
    id: 'b2',
    title: 'Join Our Community Events',
    subtitle: 'Virtual meetups every Friday — meet developers from around the world.',
    image: 'https://picsum.photos/seed/banner2/1200/400',
  },
  {
    id: 'b3',
    title: 'Share Your Story',
    subtitle: 'Post photos, videos, and updates with friends and groups.',
    image: 'https://picsum.photos/seed/banner3/1200/400',
  },
]

export const trendingTopics = [
  { id: 't1', tag: '#ReactJS', posts: '12.4K' },
  { id: 't2', tag: '#WebDev', posts: '8.7K' },
  { id: 't3', tag: '#TravelPhotography', posts: '5.2K' },
  { id: 't4', tag: '#TechNews', posts: '15.1K' },
  { id: 't5', tag: '#WeekendVibes', posts: '3.8K' },
]

export const initialConversations = [
  {
    id: 'conv1',
    type: 'direct',
    name: 'Sarah Miller',
    avatar: 'https://i.pravatar.cc/150?img=5',
    participants: ['u1', 'u2'],
    messages: [
      { id: 'm1', senderId: 'u2', text: 'Hey Alex! Are you free this weekend?', time: '10:30 AM' },
      { id: 'm2', senderId: 'u1', text: 'Yes! Want to grab coffee?', time: '10:32 AM' },
      { id: 'm3', senderId: 'u2', text: 'Sounds perfect! See you Saturday.', time: '10:35 AM' },
    ],
  },
  {
    id: 'conv2',
    type: 'direct',
    name: 'James Wilson',
    avatar: 'https://i.pravatar.cc/150?img=8',
    participants: ['u1', 'u3'],
    messages: [
      { id: 'm4', senderId: 'u3', text: 'Did you see the new React 19 features?', time: 'Yesterday' },
      { id: 'm5', senderId: 'u1', text: 'Yes! The compiler is amazing.', time: 'Yesterday' },
    ],
  },
  {
    id: 'conv3',
    type: 'group',
    name: 'Dev Team Chat',
    avatar: 'https://i.pravatar.cc/150?img=33',
    participants: ['u1', 'u3', 'u5', 'u7'],
    messages: [
      { id: 'm6', senderId: 'u5', text: 'Sprint planning at 2 PM today.', time: '9:00 AM' },
      { id: 'm7', senderId: 'u7', text: 'I will be there.', time: '9:05 AM' },
      { id: 'm8', senderId: 'u1', text: 'Got it, see you all then!', time: '9:10 AM' },
    ],
  },
]

export const initialNotifications = [
  { id: 'n1', type: 'like', user: 'Sarah Miller', avatar: 'https://i.pravatar.cc/150?img=5', text: 'liked your post', time: '5 min ago', read: false },
  { id: 'n2', type: 'comment', user: 'James Wilson', avatar: 'https://i.pravatar.cc/150?img=8', text: 'commented on your post: "Great work!"', time: '1 hour ago', read: false },
  { id: 'n3', type: 'friend', user: 'Emily Davis', avatar: 'https://i.pravatar.cc/150?img=9', text: 'sent you a friend request', time: '3 hours ago', read: false },
  { id: 'n4', type: 'message', user: 'Michael Chen', avatar: 'https://i.pravatar.cc/150?img=11', text: 'sent you a message', time: '5 hours ago', read: true },
  { id: 'n5', type: 'like', user: 'Lisa Anderson', avatar: 'https://i.pravatar.cc/150?img=20', text: 'liked your photo', time: '1 day ago', read: true },
]
