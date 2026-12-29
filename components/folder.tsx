import { asset } from "@/lib/asset";

// Folder shape and glass front adapted from "Glassmorphism Folder Cards"
// https://21st.dev/@kedhareswer/components/glass-folder-cards
const back =
  "M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z";
const front =
  "M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 176A22 22 0 0 1 318 198L22 198A22 22 0 0 1 0 176Z";

export function Folder({
  title,
  note,
  files,
  onOpen,
}: {
  title: string;
  note: string;
  files: string[];
  onOpen: () => void;
}) {
  return (
    <button type="button" className="folder" onClick={onOpen}>
      <span className="folder-stage">
        <span className="folder-back" style={{ clipPath: `path("${back}")` }} />
        <span className="folder-sheets">
          {files.slice(0, 3).map((file) => (
            // biome-ignore lint/performance/noImgElement: static export
            <img
              key={file}
              src={asset(`creative/${file}-small.webp`)}
              alt=""
              loading="lazy"
            />
          ))}
        </span>
        <span className="folder-front" style={{ clipPath: `path("${front}")` }}>
          <svg viewBox="0 0 340 198" aria-hidden="true">
            <path d={front} />
          </svg>
          <span className="folder-label">
            <span className="folder-title">{title}</span>
            <span className="folder-note">{note}</span>
          </span>
        </span>
      </span>
    </button>
  );
}
