"use client";

// Renders a <script> that runs while the HTML loads, before React starts.
// From the Next.js guide "How to prevent flash before hydration": the type
// switch stops React warning about rendering a <script> in the browser.
export function InlineScript({ html }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
