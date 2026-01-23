'use client';

import { useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import dayjs from 'dayjs';
import { fetchTickets } from '@/services/tickets.api';
import { Ticket } from '@/types/ticket';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';


const statusClassMap = {
  OPEN: 'bg-yellow-200 text-yellow-900',
  IN_PROGRESS: 'bg-yellow-100 text-yellow-800',
  RESOLVED: 'bg-green-100 text-green-700',
};

const priorityClassMap = {
  LOW: 'bg-stone-100 text-stone-700',
  MEDIUM: 'bg-yellow-100 text-yellow-800',
  HIGH: 'bg-rose-100 text-rose-700'
};


const PAGE_SIZE = 10;

export default function TicketsListPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest');
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['tickets', search, status, priority, sort, page],
    queryFn: () =>
      fetchTickets({
        q: search,
        status,
        priority,
        sort,
        page,
        limit: PAGE_SIZE
      }),
    placeholderData: (previousData) => previousData
  });
  
  if (isLoading) {
    return <p className="p-6">Loading tickets...</p>;
  }

  if (isError) {
    return <p className="p-6 text-red-500">Failed to load tickets.</p>;
  }

  return (
    <main className="p-6 max-w-5xl mx-auto">
      <div className="rounded-2xl border border-yellow-200/70 bg-white/80 backdrop-blur-sm p-6 space-y-4 shadow-sm">
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-800">
            Support Tickets
          </h1>
          <p className="text-sm text-slate-600">
            Manage and track customer support issues
          </p>
        </div>
        {/* Filters */}
        <div
          className="flex flex-col gap-3 rounded-xl bg-yellow-100/60
                border border-yellow-200/70 p-4"
        >
          {/* Search */}
          <Input
            className="w-full"
            placeholder="Search by title or description"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            aria-label="Search tickets"
          />

          {/* Controls row */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by status"
              className="border border-yellow-300 rounded-md px-2 py-1 text-sm bg-white"
            >
              <option value="">All Status</option>
              <option value="OPEN">OPEN</option>
              <option value="IN_PROGRESS">IN_PROGRESS</option>
              <option value="RESOLVED">RESOLVED</option>
            </select>

            <select
              value={priority}
              onChange={(e) => {
                setPriority(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by priority"
              className="border border-yellow-300 rounded-md px-2 py-1 text-sm bg-white"
            >
              <option value="">All Priority</option>
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
            </select>

            <button
              onClick={() =>
                setSort((prev) => (prev === "newest" ? "oldest" : "newest"))
              }
              className="ml-auto text-sm font-medium text-yellow-900
                 hover:underline whitespace-nowrap"
            >
              Sort: {sort === "newest" ? "Newest ↓" : "Oldest ↑"}
            </button>

            <Link
              href="/tickets/new"
              className="rounded-md bg-yellow-300 px-4 py-2 text-sm font-medium
               text-yellow-900 hover:bg-yellow-400"
            >
              + Create Ticket
            </Link>
          </div>
        </div>

        {/* List */}
        {data?.map((ticket) => (
          <Link
            href={`/tickets/${ticket.id}`}
            key={ticket.id}
            className="group block cursor-pointer rounded-2xl border border-yellow-200/70
                     bg-white/80 p-4 space-y-2
                     hover:bg-yellow-50/70 transition
                     focus:outline-none focus:ring-2 focus:ring-yellow-300"
          >
            {/* Top row */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div>
                <h2 className="font-semibold text-slate-800 group-hover:underline">
                  {ticket.title}
                </h2>
                <p className="text-sm text-slate-600 line-clamp-2">
                  {ticket.description}
                </p>
              </div>

              <div className="flex gap-2 flex-wrap">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium
            ${
              ticket.status === "OPEN"
                ? "bg-amber-200 text-amber-900"
                : ticket.status === "IN_PROGRESS"
                  ? "bg-yellow-200 text-yellow-900"
                  : "bg-emerald-100 text-emerald-700"
            }`}
                >
                  {ticket.status}
                </span>

                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium
            ${
              ticket.priority === "HIGH"
                ? "bg-rose-100 text-rose-700"
                : ticket.priority === "MEDIUM"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-stone-100 text-stone-700"
            }`}
                >
                  {ticket.priority}
                </span>
              </div>
            </div>

            {/* Footer */}
            <p className="text-xs text-slate-500">
              Created: {dayjs(ticket.createdAt).format("DD/MM/YYYY hh:mm A")}
            </p>
          </Link>
        ))}

        {/* <Table>
          <TableHeader>
          <TableRow className="bg-amber-100/60 hover:bg-amber-100/60">
              <TableHead className="font-semibold">Title</TableHead>
              <TableHead className="font-semibold">Status</TableHead>
              <TableHead className="font-semibold">Priority</TableHead>
              <TableHead className="font-semibold">Created</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {data?.map((ticket) => (
              <TableRow
                key={ticket.id}
                className="hover:bg-amber-50/70 transition-colors"
              >
                <TableCell className="font-medium">{ticket.title}</TableCell>

                <TableCell>
                  <Badge className={statusClassMap[ticket.status]}>
                    {ticket.status}
                  </Badge>
                </TableCell>

                <TableCell>
                  <Badge className={priorityClassMap[ticket.priority]}>
                    {ticket.priority}
                  </Badge>
                </TableCell>

                <TableCell>
                  {new Date(ticket.createdAt).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table> */}

        {/* Pagination */}
        <div className="flex items-center gap-3 justify-center pt-4">
          <Button
            variant="outline"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Prev
          </Button>

          <span className="text-sm text-muted-foreground">Page {page}</span>

          <Button
            variant="outline"
            disabled={data && data.length < PAGE_SIZE}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </main>
  );
}
