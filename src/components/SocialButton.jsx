/* Botão genérico para um link social com a11y e estados visuais */
export default function SocialButton({
  children,
  href = "#",
  variant = "default",
}) {
  // base de estilos
  const base = [
    "inline-flex w-full items-center justify-center gap-2 select-none",
    "rounded-lg py-3 font-semibold",
    "transition-colors duration-150",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-card",
    "active:translate-y-[1px] motion-safe:active:scale-[.99]",
  ].join(" ");

  const styles =
    variant === "accent"
      ? ["bg-accent text-black", "hover:brightness-95"].join(" ")
      : ["bg-[#333333] text-white", "hover:bg-[#3a3a3a]"].join(" ");

  const label =
    typeof children === "string"
      ? `${children} (abre em nova aba)`
      : "Abrir link (nova aba)";

  return (
    <a
      className={`${base} ${styles}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
    >
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}
