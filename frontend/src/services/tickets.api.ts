import { apiFetch } from './api';
import { Ticket } from '@/types/ticket';
import { TicketComment } from '@/types/comments';


type FetchTicketsParams = {
    q?: string;
    status?: string;
    priority?: string;
    sort?: 'newest' | 'oldest';
    page?: number;
    limit?: number;
};

// Fetch all tickets
export const fetchTickets = async (
    params: FetchTicketsParams
): Promise<Ticket[]> => {
    const query = new URLSearchParams(
        Object.entries(params).reduce((acc, [key, value]) => {
            if (value !== undefined && value !== '') {
                acc[key] = String(value);
            }
            return acc;
        }, {} as Record<string, string>)
    ).toString();

    return apiFetch(`/tickets?${query}`);
};

// Fetch ticket by ID
export const fetchTicketById = async (
    ticketId: string
): Promise<Ticket> => {
    return apiFetch(`/tickets/${ticketId}`);
};

// Fetch Comments By ticket Id
export const fetchCommentsByTicket = async (
    ticketId: string,
    page: number,
    limit = 5
  ): Promise<TicketComment[]> => {
    return apiFetch(
      `/tickets/${ticketId}/comments?page=${page}&limit=${limit}`
    );
  }

// Add comment
export const addComment = async ({
    ticketId,
    authorName,
    message
}: {
    ticketId: string;
    authorName: string;
    message: string;
}) => {
    return apiFetch(`/tickets/${ticketId}/comments`, {
        method: 'POST',
        body: JSON.stringify({
            authorName,
            message
        })
    });
};

// Update ticket Status
export const updateTicketStatus = async ({
    ticketId,
    status
}: {
    ticketId: string;
    status: string;
}) => {
    return apiFetch(`/tickets/${ticketId}`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
    });
};

export const createTicket = async ({
    title,
    description,
    priority
  }: {
    title: string;
    description: string;
    priority: string;
  }): Promise<Ticket> => {
    return apiFetch('/tickets', {
      method: 'POST',
      body: JSON.stringify({ title, description, priority })
    });
  };

// Delete Ticket
export const deleteTicket = async (
    ticketId: string
): Promise<Ticket> => {
    return apiFetch(`/tickets/${ticketId}`, {
        method: 'DELETE'
    });
};