export function ToolName({ className = "" }: { className?: string }) {
  return (
    <span className={`tool-name ${className}`.trim()} aria-label="MARMOLERIA">
      MARMOLER<strong>IA</strong>
    </span>
  );
}
