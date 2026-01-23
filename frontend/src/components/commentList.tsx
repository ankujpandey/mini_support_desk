import { TicketComment } from '@/types/comments';
import dayjs from 'dayjs';

type Comment = {
  id: string;
  authorName: string;
  message: string;
  createdAt: string;
};

type Props = {
  comments: TicketComment[];
  hasMore?: boolean;
  loadingMore?: boolean;
  onLoadMore?: () => void;
};

export default function CommentList({
  comments,
  hasMore = false,
  loadingMore = false,
  onLoadMore
}: Props) {
  if (comments.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        No comments yet.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {comments.map((comment) => (
        <div
          key={comment.id}
          className="rounded-xl border bg-white p-3"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-semibold text-gray-900">
              {comment.authorName}
            </span>
            <span>
              {dayjs(comment.createdAt).format('DD/MM/YYYY hh:mm A')}
            </span>
          </div>

          <p className="text-sm text-slate-700">
            {comment.message}
          </p>
        </div>
      ))}

      {/* Load more (optimistic, subtle) */}
      {hasMore && onLoadMore && (
        <div className="pt-2">
          <button
            onClick={onLoadMore}
            disabled={loadingMore}
            className="text-xs text-yellow-700 hover:underline
                       disabled:opacity-50"
          >
            {loadingMore ? 'Loading more comments…' : 'Load more comments'}
          </button>
        </div>
      )}
    </div>
  );
}
