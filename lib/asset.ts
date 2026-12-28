// Files in "public" need the repository name in front on GitHub Pages.
export const asset = (file: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${file}`;
