import { trendingTopics } from '../data/mockData'
import './TrendingTopics.css'

export default function TrendingTopics() {
  return (
    <aside className="trending-topics card">
      <h3>Trending Topics</h3>
      <ul>
        {trendingTopics.map((topic, i) => (
          <li key={topic.id}>
            <span className="rank">{i + 1}</span>
            <div>
              <strong>{topic.tag}</strong>
              <span className="post-count">{topic.posts} posts</span>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  )
}
