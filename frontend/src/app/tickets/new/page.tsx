"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { createTicket } from "@/services/tickets.api";
import { Ticket } from "@/types/ticket";
import {
  createTicketSchema,
  CreateTicketFormValues,
} from "@/schema/createTicket.schema";

export default function CreateTicketPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CreateTicketFormValues>({
    resolver: zodResolver(createTicketSchema),
    defaultValues: {
      priority: "MEDIUM",
    },
  });

  const createMutation = useMutation({
    mutationFn: createTicket,

    onSuccess: (ticket) => {
      router.push(`/tickets/${ticket.id}`);
    },

    onError: (error: any) => {
      console.log("backend error:", error);

      // apiFetch already threw parsed JSON
      if (error?.errors && Array.isArray(error.errors)) {
        error.errors.forEach((err: any) => {
          setError(err.path[0], {
            type: "server",
            message: err.message,
          });
        });
        return;
      }

      // unknown / fallback error
      setError("root", {
        type: "server",
        message: error?.message || "Failed to create ticket",
      });
    },
  });

  const onSubmit = (data: CreateTicketFormValues) => {
    createMutation.mutate(data);
  };

  return (
    <main className="p-6 max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-semibold text-slate-800">
        Create New Ticket
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-2xl border border-yellow-200/70 bg-white/80 p-6 space-y-4"
      >
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Title
          </label>
          <input
            {...register("title")}
            className={`mt-1 w-full rounded-md border p-2 text-sm
              ${errors.title ? "border-red-500" : ""}`}
          />
          {errors.title && (
            <p className="text-xs text-red-600 mt-1">{errors.title.message}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Description
          </label>
          <textarea
            rows={4}
            {...register("description")}
            className={`mt-1 w-full rounded-md border p-2 text-sm
              ${errors.description ? "border-red-500" : ""}`}
          />
          {errors.description && (
            <p className="text-xs text-red-600 mt-1">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Priority */}
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Priority
          </label>
          <select
            {...register("priority")}
            className="mt-1 rounded-md border px-3 py-2 text-sm"
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>

        {/* API error */}
        {errors.root && (
          <p className="text-sm text-red-600">{errors.root.message}</p>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={isSubmitting || createMutation.isPending}
            className="rounded-md bg-yellow-300 px-4 py-2 text-sm font-medium
                       text-yellow-900 hover:bg-yellow-400 disabled:opacity-50"
          >
            {createMutation.isPending ? "Creating…" : "Create Ticket"}
          </button>

          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-md border px-4 py-2 text-sm"
          >
            Cancel
          </button>
        </div>
      </form>
    </main>
  );
}
