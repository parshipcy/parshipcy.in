import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ErrorPage } from './ErrorPage';
import { BlogContent } from '../components/BlogContent';
import { Icon } from '../components/Icon';
import { Layout } from '../components/Layout';
import { getBlogBySlug } from '../data/blogs';
import { usePageObservers } from '../hooks/usePageObservers';

export function BlogPostPage() {
  const { slug } = useParams();
  const post = getBlogBySlug(slug);
  const mainRef = useRef(null);
  usePageObservers(mainRef);

  if (!post) {
    return <ErrorPage />;
  }

  return (
    <Layout>
      <main className="wrap page" ref={mainRef}>
        <header className="page-head rv">
          <Link className="page-back" to="/blog">
            <Icon name="arrowLeft" />
            All blogs
          </Link>
          <h1 className="page-title">{post.title}</h1>
        </header>
        <BlogContent blocks={post.blocks} />
      </main>
    </Layout>
  );
}
