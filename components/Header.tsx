import Link from "next/link";

export function Header() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(255, 255, 255, 0.9)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)"
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1rem 0"
        }}
      >
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            fontWeight: 700,
            fontSize: "1.15rem"
          }}
        >
          <span
            style={{
              width: 40,
              height: 40,
              borderRadius: "12px",
              background:
                "linear-gradient(135deg, rgba(23,92,211,0.9), rgba(15,61,142,0.9))",
              display: "grid",
              placeItems: "center",
              color: "white",
              fontWeight: 700
            }}
          >
            DA
          </span>
          DataGuard AI
        </Link>
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1.5rem",
            fontSize: "0.95rem"
          }}
        >
          <Link href="#features">Özellikler</Link>
          <Link href="#compliance">Uyum</Link>
          <Link href="#platform">Platform</Link>
          <Link
            href="#contact"
            style={{
              background: "var(--primary)",
              color: "white",
              padding: "0.6rem 1.2rem",
              borderRadius: "999px",
              fontWeight: 600
            }}
          >
            Demo Talep Et
          </Link>
        </nav>
      </div>
    </header>
  );
}
