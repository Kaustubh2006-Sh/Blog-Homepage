import useSWR from 'swr';
import { Link } from 'react-router-dom';

const fetcher = (...args) => fetch(...args).then(res => res.json());

function Home() {
  const { data: posts, error } = useSWR('http://localhost:5173/api/posts', fetcher);

  if (error) return <div className="text-red-500">Failed to load posts</div>;
  if (!posts) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <div key={post.id} className="border p-4 rounded shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold">{post.title}</h2>
          <p className="text-gray-600">{post.description}</p>
          <Link to={`/post/${post.id}`} className="text-blue-500 hover:underline mt-2 inline-block">
            Read More
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Home;
