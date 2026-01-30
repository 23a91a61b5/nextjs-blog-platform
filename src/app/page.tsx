import { getAllPosts } from './lib/posts';
import Link from 'next/link';

export default function Home() {
  const allPosts = getAllPosts();
  // Display only the first 10 posts for Requirement 4
  const displayPosts = allPosts.slice(0, 10);

  return (
    <main className="p-10 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Latest Blog Posts</h1>
      
      <div data-testid="post-list" className="grid gap-6">
        {displayPosts.map((post: any) => (
          <div 
            key={post.slug} 
            data-testid={`post-card-${post.slug}`} 
            className="border p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <h2 className="text-2xl font-semibold mb-2">{post.title}</h2>
            <p className="text-gray-600 mb-4">{post.excerpt}</p>
            <Link 
              href={`/posts/${post.slug}`} 
              data-testid={`read-more-${post.slug}`}
              className="text-blue-600 font-medium hover:underline"
            >
              Read More →
            </Link>
          </div>
        ))}
      </div>

      {allPosts.length > 10 && (
        <div data-testid="pagination" className="mt-10 flex gap-4">
          <button data-testid="pagination-next" className="px-4 py-2 border rounded">Next</button>
        </div>
      )}
    </main>
  );
}