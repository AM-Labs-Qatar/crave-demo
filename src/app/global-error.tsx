"use client";
export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "sans-serif", padding: 32 }}>
        <h1>Menu temporarily unavailable</h1>
        <p>Please try again shortly.</p>
        <button
          type="button"
          onClick={reset}
          style={{
            minHeight: 48,
            padding: "0 18px",
            border: 0,
            borderRadius: 999,
            background: "#4BC7EC",
            color: "#042633",
            fontWeight: 700,
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
