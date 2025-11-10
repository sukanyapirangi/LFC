"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#111",
        color: "#fff",
        padding: "15px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2 style={{margin: 0}}>Lucknow Football Club </h2>
      <div>
        <Link href="/" style={{margin: "0 1rem", color:"white", textDecoration:"none"}}>Home</Link>
        <Link href="/about" style={{margin: "0 1rem", color:"white", textDecoration:"none"}}>About</Link>
        <Link href="/videos" style={{margin: "0 1rem", color:"white", textDecoration:"none"}}>videos</Link>
        <Link href="/players" style={{margin: "0 1rem", color:"white", textDecoration:"none"}}>Players</Link>
        <Link href="/register" style={{margin: "0 1rem", color:"white", textDecoration:"none"}}>Register</Link>
        <Link href="/contact" style={{margin: "0 1rem", color:"white", textDecoration:"none"}}>Contact</Link>
        
      </div>
    </nav>
  );
}