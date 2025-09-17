import useSWR from 'swr';
import { useParams, Link } from 'react-router-dom';

const fetcher = (...args) => fetch(...args).then(res => res.json());

function Post() {
  const { id } = useParams();
  const { data: post, error } = useSWR(`http://localhost:5173/api/posts/${id}`, fetcher);

  if (error) return <div className="text-red-500">Failed to load post</div>;
  if (!post) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">{post.title}</h2>
      <p className="text-gray-600">{post.description}</p>
      <p className="text-sm text-gray-400 mt-2">{post.date}</p>
      <Link to="/" className="text-blue-500 hover:underline mt-4 inline-block">
        ← Back to Home
      </Link>
    </div>
  );
}

export default Post;

