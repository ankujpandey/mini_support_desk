"use client";

import { useParams, useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

// APIs
import {
  fetchTicketById,
  fetchCommentsByTicket,
  addComment,
  updateTicketStatus,
  deleteTicket,
} from "@/services/tickets.api";

// Components
import TicketStatusSelect from "@/components/ticketStatusSelect";
import CommentList from "@/components/commentList";
import AddCommentForm from "@/components/addCommentForm";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { TicketComment } from "@/types/comments";
import { Trash2 } from "lucide-react";

export default function TicketDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [comments, setComments] = useState<TicketComment[]>([]);
  const [page, setPage] = useState(1);
  const limit = 5;

  /* ------------------ Queries ------------------ */

  const {
    data: ticket,
    isLoading: ticketLoading,
    isError: ticketError,
  } = useQuery({
    queryKey: ["ticket", id],
    queryFn: () => fetchTicketById(id as string),
  });

  const { data: fetchedComments = [], isLoading: commentsLoading } = useQuery<
    TicketComment[]
  >({
    queryKey: ["comments", id, page],
    queryFn: () => fetchCommentsByTicket(id as string, page, limit),
    placeholderData: (prev) => prev ?? [],
  });

  const hasMore = comments.length === limit;

  useEffect(() => {
    setComments((prev) => {
      const map = new Map<string, TicketComment>();

      prev.forEach((c) => map.set(c.id, c));

      fetchedComments.forEach((c) => map.set(c.id, c));

      return Array.from(map.values());
    });
  }, [fetchedComments]);

  /* ------------------ Mutations ------------------ */
  const statusMutation = useMutation<
    unknown,
    Error,
    { ticketId: string; status: string }
  >({
    mutationFn: updateTicketStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ticket", id] });
    },
  });

  const commentMutation = useMutation({
    mutationFn: addComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", id] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTicket,
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ["ticket", id] });
      queryClient.invalidateQueries({ queryKey: ["ticket", id] });
      //   toast.success('Ticket deleted');
      router.replace('/');
    },
  });

  /* ------------------ States ------------------ */

  if (ticketLoading) {
    return <p className="p-6 text-sm text-slate-500">Loading ticket…</p>;
  }

  if (ticketError || !ticket) {
    return (
      <p className="p-6 text-sm text-red-600">Failed to load ticket details.</p>
    );
  }

  /* ------------------ Handlers ------------------ */

  const handleStatusChange = (value: string) => {
    const ticketId = ticket.id;

    statusMutation.mutate({
      ticketId,
      status: value,
    });
  };

  const handleDelete = () => {
    if (!ticket?.id) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this ticket?"
    );

    if (!confirmDelete) return;

    deleteMutation.mutate(ticket.id);
  };

  /* ------------------ UI ------------------ */

  return (
    <main className="p-8 max-w-4xl mx-auto space-y-8">
      {/* Back */}
      <button
        onClick={() => router.replace('/')}
        className="text-sm text-yellow-700/80 hover:underline"
      >
        ← Back to tickets
      </button>

      {/* Ticket Info */}
      <section className="rounded-2xl border border-yellow-200/70 bg-white/80 p-6 space-y-6">
        {/* Header row */}
        <div className="flex items-start justify-between gap-6">
          <div className="min-w-0">
            <h1 className="text-xl font-semibold text-slate-800 truncate">
              {ticket.title}
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Ticket ID: {ticket.id}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <TicketStatusSelect
              value={ticket.status}
              onChange={handleStatusChange}
              loading={statusMutation.isPending}
            />

            <button
              onClick={handleDelete}
              aria-label="Delete ticket"
              title="Delete ticket"
              className="p-2 rounded-md text-red-500 hover:bg-red-50 hover:text-red-600 transition"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        {/* Meta info row */}
        <div className="flex flex-wrap gap-3 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1 rounded-full bg-yellow-100 px-3 py-1">
            <strong>Priority:</strong> {ticket.priority}
          </span>
          <span>
            Created: {dayjs(ticket.createdAt).format("DD/MM/YYYY hh:mm A")}
          </span>
          <span className="text-slate-400">
            Updated: {dayjs(ticket.updatedAt).format("DD/MM/YYYY hh:mm A")}
          </span>
        </div>

        {/* Description */}
        <div className="pt-2 border-t border-yellow-100">
          <h2 className="text-sm font-semibold text-slate-700 mb-1">
            Description
          </h2>
          <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
            {ticket.description}
          </p>
        </div>
      </section>

      {/* Comments */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-slate-700">Comments</h2>

        {commentsLoading ? (
          <p className="text-sm text-slate-500">Loading comments…</p>
        ) : (
          <CommentList
            comments={comments}
            hasMore={hasMore}
            loadingMore={commentsLoading}
            onLoadMore={() => setPage((p) => p + 1)}
          />
        )}
      </section>

      {/* Add Comment */}
      <section className="rounded-xl border border-yellow-200/70 bg-yellow-50 p-4">
        <AddCommentForm
          onSubmit={(text) =>
            commentMutation.mutate({
              ticketId: ticket.id,
              authorName: "Ankuj", // TODO: later can come from author
              message: text,
            })
          }
          loading={commentMutation.isPending}
        />
      </section>
    </main>
  );
}
