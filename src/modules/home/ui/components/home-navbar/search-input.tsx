"use client";

import { Search } from "lucide-react";

export function SearchInput() {
  // purely UI for now
  return (
    <form className="flex w-full max-w-lg" onSubmit={(e) => e.preventDefault()}>
      <div className="relative w-full">
        <input
          type="text"
          placeholder="Search"
          className="w-full rounded-l-full border border-input bg-background px-4 py-2 text-sm outline-none focus:border-blue-500"
        />
      </div>
      <button
        type="submit"
        className="flex items-center justify-center rounded-r-full border border-l-0 border-input bg-muted px-5 py-2.5 text-sm hover:bg-muted/70"
      >
        <Search className="h-4 w-4" />
      </button>
    </form>
  );
}
