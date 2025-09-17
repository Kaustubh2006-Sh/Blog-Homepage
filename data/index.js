import Link from 'next/link';
import posts from '../data/posts';

export default function Home({ posts }) {
  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Blog Posts (Static Props)</h1>
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="border p-4 rounded shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold">{post.title}</h2>
            <p className="text-gray-600">{post.description}</p>
            <Link href={`/post/${post.id}`} className="text-blue-500 hover:underline mt-2 inline-block">
              Read More
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  // This will run at build time
  return {
    props: {
      posts
    }
  };
}
import posts from '../../../data/posts';

export default function handler(req, res) {
  if (req.method === 'GET') {
    // Return all posts
    res.status(200).json(posts);
  } else if (req.method === 'POST') {
    // Create a new post (for demonstration only, not saving permanently)
    const { title, description, date } = req.body;

    if (!title || !description || !date) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const newPost = {
      id: posts.length + 1,
      title,
      description,
      date
    };

    posts.push(newPost);

    return res.status(201).json(newPost);
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('/api/posts')
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <Head>
        <title>My Blog - Home</title>
        <meta name="description" content="Welcome to my blog where I share articles on JavaScript, Next.js, CSS, and more." />
      </Head>
      <h1 className="text-3xl font-bold mb-6 text-center">Blog Posts (API)</h1>
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="border p-4 rounded shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold">{post.title}</h2>
            <p className="text-gray-600">{post.description}</p>
            <Link href={`/post/${post.id}`} className="text-blue-500 hover:underline mt-2 inline-block">
              Read More
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
