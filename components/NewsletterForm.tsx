"use client";

export default function NewsletterForm() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const input = (e.target as HTMLFormElement).querySelector("input");
        if (input) input.value = "";
      }}
      className="flex gap-2 w-full md:w-auto"
    >
      <input
        type="email"
        placeholder="Your Email"
        className="flex-1 md:w-64 bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
      >
        Subscribe
      </button>
    </form>
  );
}
