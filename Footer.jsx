export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#111",
        color: "#fff",
        textAlign: "center",
        padding: "10px",
        marginTop: "30px",
      }}
    >
      <p>© {new Date().getFullYear()} Lucknow Football Club | All Rights Reserved</p>
    </footer>
  );
}