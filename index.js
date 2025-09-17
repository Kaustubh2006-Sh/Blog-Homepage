import Head from 'next/head';
import Link from 'next/link';
import posts from '../data/posts';

export default function Home({ posts }) {
  return (
    <div className="max-w-4xl mx-auto p-4">
      <Head>
        <title>My Blog - Home</title>
        <meta name="description" content="Welcome to my blog where I share articles on JavaScript, Next.js, CSS, and more." />
      </Head>
      <h1 className="text-3xl font-bold mb-6 text-center">Blog Posts</h1>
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
  return {
    props: {
      posts
    }
  };
}
