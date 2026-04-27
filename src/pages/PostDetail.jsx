import { useParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import CommentCard from "../components/CommentCard";
import "../styles/pages.css";

const BASE = "https://jsonplaceholder.typicode.com";

export default function PostDetail() {
  const { id } = useParams();

  const {
    data: post,
    loading: postLoading,
    error,
  } = useFetch(`${BASE}/posts/${id}`);

  const {
    data: comments,
    loading: commentsLoading,
  } = useFetch(`${BASE}/posts/${id}/comments`);

  if (postLoading || commentsLoading)
    return <p className="status">Loading...</p>;

  if (error)
    return <p className="status status--error">{error}</p>;

  return (
    <section className="page">
      <article className="post-detail">
        <h1 className="post-detail__title">{post.title}</h1>

        <p className="post-detail__meta">
          By{" "}
          <Link to={`/users/${post.userId}`}>
            User #{post.userId}
          </Link>
        </p>

        <p className="post-detail__body">{post.body}</p>
      </article>

      <section className="comments">
        <h2 className="comments__heading">
          Comments ({comments?.length})
        </h2>

        {comments?.map((c) => (
          <CommentCard key={c.id} {...c} />
        ))}
      </section>
    </section>
  );
}