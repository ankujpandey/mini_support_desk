import { useState, type FormEvent } from 'react';

type Props = {
  onSubmit: (text: string) => void;
  loading?: boolean;
};

export default function AddCommentForm({
  onSubmit,
  loading
}: Props) {
  const [text, setText] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmit(text);
    setText('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-2"
    >
      <label htmlFor="comment" className="text-sm font-medium">
        Add a comment
      </label>

      <textarea
        id="comment"
        rows={3}
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
        className="w-full border rounded-md p-2 text-sm"
      />

      <button
        type="submit"
        disabled={loading || !text.trim()}
        className="rounded-md bg-yellow-200 px-4 py-1.5 text-sm
                   text-yellow-900 hover:bg-yellow-300 disabled:opacity-50"
      >
        Add Comment
      </button>
    </form>
  );
}
