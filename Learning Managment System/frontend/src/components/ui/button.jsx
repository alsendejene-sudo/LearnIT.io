
function Button({
  children,
  variant = "primary",
  type = "button",
  onClick,
  disabled = false,
}) {
  return (
    <button
      className={`button button-${variant} ${variant === "yellow" ? "button-yellow" : ""}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
