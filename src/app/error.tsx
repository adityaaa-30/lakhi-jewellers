"use client";

// A retry is available if the directory data cannot be loaded.
export default function DirectoryError({ reset }: { error: Error; reset: () => void }) {
  return <main className="page-shell error-state">
    <h1>Directory unavailable</h1>
    <p>We couldn’t load the directory. Please try again.</p>
    <button className="reset-button" onClick={reset}>Try again</button>
  </main>;
}

