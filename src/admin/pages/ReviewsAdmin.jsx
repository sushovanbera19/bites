import { useEffect, useState } from "react";
import { MdCheck, MdDelete } from "react-icons/md";
import AdminTopbar from "../layout/AdminTopbar";
import Badge from "../components/Badge";
import { getReviews, updateReviewStatus, deleteReview } from "../../services/api";

const ReviewsAdmin = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  const loadReviews = () => {
    getReviews().then((data) => {
      setReviews(data);
      setLoading(false);
    });
  };

  useEffect(loadReviews, []);

  const handleApprove = async (id) => {
    await updateReviewStatus(id, "approved");
    loadReviews();
  };

  const handleDelete = async (id) => {
    await deleteReview(id);
    loadReviews();
  };

  const filtered =
    filter === "All" ? reviews : reviews.filter((r) => r.status === filter);

  return (
    <>
      <AdminTopbar title="Reviews" />
      <div className="admin-page-body">
        <div className="admin-toolbar">
          <div className="admin-filter-chips">
            {["All", "pending", "approved"].map((s) => (
              <button
                key={s}
                className={`filter-chip ${filter === s ? "active" : ""}`}
                onClick={() => setFilter(s)}
              >
                {s === "All" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="admin-card">
          {loading ? (
            <p className="chart-empty">Loading reviews...</p>
          ) : filtered.length === 0 ? (
            <p className="chart-empty">No reviews here.</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Dish</th>
                  <th>Rating</th>
                  <th>Comment</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((review) => (
                  <tr key={review.id}>
                    <td>{review.name}</td>
                    <td>{review.dish}</td>
                    <td>{"★".repeat(review.rating)}</td>
                    <td className="review-comment-cell">{review.comment}</td>
                    <td>
                      <Badge tone={review.status === "approved" ? "green" : "yellow"}>
                        {review.status}
                      </Badge>
                    </td>
                    <td className="table-actions">
                      {review.status !== "approved" && (
                        <button
                          className="icon-btn success"
                          onClick={() => handleApprove(review.id)}
                          title="Approve"
                        >
                          <MdCheck />
                        </button>
                      )}
                      <button
                        className="icon-btn danger"
                        onClick={() => handleDelete(review.id)}
                        title="Delete"
                      >
                        <MdDelete />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};

export default ReviewsAdmin;
