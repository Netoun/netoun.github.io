interface GlyphProps {
  children: React.ReactNode;
  className?: string;
}

export function Glyph({ children, className }: GlyphProps) {
  return (
    <span className={className} aria-hidden="true">
      {children}
    </span>
  );
}
