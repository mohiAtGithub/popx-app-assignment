function Button({
  text,
  background = "#6C25FF",
  color = "#fff",
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        height: "48px",
        border: "none",
        borderRadius: "8px",
        background,
        color,
        fontWeight: "600",
        fontSize: "16px",
        marginTop: "15px",
      }}
    >
      {text}
    </button>
  );
}

export default Button;