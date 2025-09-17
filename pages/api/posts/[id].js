import { useRouter } from 'next/router';
import Link from 'next/link';
import posts from '../../data/posts';

export default function Post({ post }) {
  const router = useRouter();

  if (router.isFallback) {
    return <div>Loading...</div>;
  }

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto p-4">
        <h2 className="text-xl font-bold">Post not found</h2>
        <Link href="/" className="text-blue-500 hover:underline">Go back</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">{post.title}</h2>
      <p className="text-gray-600">{post.description}</p>
      <p className="text-sm text-gray-400 mt-2">{post.date}</p>
      <Link href="/" className="text-blue-500 hover:underline mt-4 inline-block">
        ← Back to Home
      </Link>
    </div>
  );
}

export async function getServerSideProps(context) {
  const { id } = context.params;
  const post = posts.find((p) => p.id === parseInt(id));

  return {
    props: {
      post: post || null
    }
  };
}
import Head from 'next/head';
import { useRouter } from 'next/router';
import Link from 'next/link';
import posts from '../../data/posts';

export default function Post({ post }) {
  const router = useRouter();

  if (router.isFallback) {
    return <div>Loading...</div>;
  }

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto p-4">
        <Head>
          <title>Post Not Found</title>
          <meta name="robots" content="noindex" />
        </Head>
        <h2 className="text-xl font-bold">Post not found</h2>
        <Link href="/" className="text-blue-500 hover:underline">Go back</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <Head>
        <title>{post.title}</title>
        <meta name="description" content={post.description} />
      </Head>
      <h2 className="text-2xl font-bold mb-4">{post.title}</h2>
      <p className="text-gray-600">{post.description}</p>
      <p className="text-sm text-gray-400 mt-2">{post.date}</p>
      <Link href="/" className="text-blue-500 hover:underline mt-4 inline-block">
        ← Back to Home
      </Link>
    </div>
  );
}

export async function getServerSideProps(context) {
  const { id } = context.params;
  const post = posts.find((p) => p.id === parseInt(id));

  return {
    props: {
      post: post || null
    }
  };
}
import posts from '../../../data/posts';

export default function handler(req, res) {
  const { id } = req.query;
  const postId = parseInt(id);

  const post = posts.find(p => p.id === postId);

  if (!post) {
    return res.status(404).json({ message: "Post not found." });
  }

  if (req.method === 'GET') {
    return res.status(200).json(post);
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
import posts from '../../../data/posts';

export default function handler(req, res) {
  const { id } = req.query; // Extract the dynamic parameter
  const postId = parseInt(id);

  const post = posts.find(p => p.id === postId);

  if (!post) {
    return res.status(404).json({ message: "Post not found." });
  }

  if (req.method === 'GET') {
    return res.status(200).json(post);
  } else {
    res.setHeader('Allow', ['GET']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
