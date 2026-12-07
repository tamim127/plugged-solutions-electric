import { Fragment } from "react";
import { cn } from "@/lib/utils";

/**
 * Renders a headline where *starred* parts are gold and "\n" breaks the line.
 * tone="dark" is for dark sections (bright gold), tone="light" for light sections (deep gold).
 */
export function Title({ text, tone = "dark" }: { text: string; tone?: "dark" | "light" }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line.split("*").map((part, j) =>
            j % 2 === 1 ? (
              <span key={j} className={cn(tone === "dark" ? "text-gold-grad" : "text-gold-deep")}>
                {part}
              </span>
            ) : (
              <Fragment key={j}>{part}</Fragment>
            ),
          )}
        </Fragment>
      ))}
    </>
  );
}
