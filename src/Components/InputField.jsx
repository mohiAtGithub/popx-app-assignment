function InputField({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
}) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label
        style={{
          color: "#6C25FF",
          fontSize: "14px",
          display: "block",
          marginBottom: "6px",
          fontWeight: "500",
        }}
      >
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "14px",
          border: "1px solid #d8d8d8",
          borderRadius: "8px",
          fontSize: "15px",
          background: "#fff",
        }}
      />
    </div>
  );
}

export default InputField;