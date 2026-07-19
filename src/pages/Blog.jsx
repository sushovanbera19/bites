import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/reviews-blog.css";

import Heading from "../components/layout/heading";
import { getBlogPosts } from "../services/api";

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out", once: true });
  }, []);

  useEffect(() => {
    getBlogPosts().then((data) => {
      setPosts(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="blog-page page-container">
      <div className="reviews-header" data-aos="fade-up">
        <Heading text="Our " Regheading="Blog" />
        <p>Kitchen stories, food guides and everything happening at Bites &amp; Bean.</p>
      </div>

      {loading ? (
        <p className="loading-text">Loading articles...</p>
      ) : (
        <div className="blog-grid">
          {posts.map((post, i) => (
            <Link
              to={`/blog/${post.id}`}
              className="blog-card"
              key={post.id}
              data-aos="fade-up"
              data-aos-delay={(i % 3) * 120}
            >
              <div className="blog-card-image">
                <img src={post.image} alt={post.title} />
                <span className="blog-category-badge">{post.category}</span>
              </div>
              <div className="blog-card-body">
                <span className="blog-meta">
                  {post.date} · {post.readTime}
                </span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="blog-readmore">Read more →</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Blog;
