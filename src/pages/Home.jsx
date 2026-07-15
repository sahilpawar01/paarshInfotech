import BannerSlider from '../components/BannerSlider'
import CreatePost from '../components/CreatePost'
import PostCard from '../components/PostCard'
import TrendingTopics from '../components/TrendingTopics'
import { useApp } from '../context/AppContext'

export default function Home() {
  const { filteredPosts, searchQuery } = useApp()

  return (
    <div className="page-grid">
      <div className="feed">
        <BannerSlider />
        <CreatePost />
        {filteredPosts.length === 0 ? (
          <div className="empty-state card">
            <h3>No posts found</h3>
            <p>No results for &ldquo;{searchQuery}&rdquo;</p>
          </div>
        ) : (
          filteredPosts.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </div>
      <aside className="sidebar">
        <TrendingTopics />
      </aside>
    </div>
  )
}
