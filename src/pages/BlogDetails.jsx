import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/reviews-blog.css";

import { getBlogPost, getBlogPosts } from "../services/api";

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [others, setOthers] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out", once: true });
  }, []);

  useEffect(() => {
    getBlogPost(id).then((data) => {
      if (!data) {
        navigate("/blog");
        return;
      }
      setPost(data);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    getBlogPosts().then((all) => setOthers(all.filter((p) => String(p.id) !== id).slice(0, 3)));
  }, [id, navigate]);

  if (!post) return null;

  return (
    <div className="blog-details-page page-container" data-aos="fade-up">
      <Link to="/blog" className="back-link">← Back to Blog</Link>
      <span className="blog-category-badge static">{post.category}</span>
      <h1>{post.title}</h1>
      <span className="blog-meta">
        By {post.author} · {post.date} · {post.readTime}
      </span>

      <img src={post.image} alt={post.title} className="blog-details-image" />

      <div className="blog-details-content">
        <p>{post.excerpt}</p>
        <p>
          At Bites &amp; Bean, every dish tells part of a bigger story — one
          built on fresh ingredients, careful technique and a genuine love
          for hospitality. This is just one small piece of what goes on
          behind the scenes in our kitchen every single day.
        </p>
        <p>
          Have questions about this topic or want to share your own
          experience? We would love to hear from you — reach out through
          our contact page anytime.
        </p>
      </div>

      {others.length > 0 && (
        <div className="related-blog-section">
          <h3>More From Our Blog</h3>
          <div className="blog-grid">
            {others.map((p) => (
              <Link to={`/blog/${p.id}`} className="blog-card" key={p.id}>
                <div className="blog-card-image">
                  <img src={p.image} alt={p.title} />
                </div>
                <div className="blog-card-body">
                  <span className="blog-meta">{p.date}</span>
                  <h3>{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogDetails;
