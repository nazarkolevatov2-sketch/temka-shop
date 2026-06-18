import { useState } from "react";

export default function App() {
  const products = [
    { id: 1, title: "Арбітраж PRO", price: 49, desc: "Реклама + трафік" },
    { id: 2, title: "Крипто курс", price: 59, desc: "Трейдинг 2026" },
    { id: 3, title: "Telegram бізнес", price: 39, desc: "Монетизація каналів" },
    { id: 4, title: "AI заробіток", price: 69, desc: "Гроші через AI" },
  ];

  const [cart, setCart] = useState([]);

  function add(p) {
    setCart([...cart, p]);
  }

  function remove(i) {
    setCart(cart.filter((_, index) => index !== i));
  }

  const total = cart.reduce((a, b) => a + b.price, 0);

  function pay() {
    window.open("https://send.monobank.ua/jar/44A97cd1QB", "_blank");
  }

  return (
    <div style={styles.page}>

      {/* GLASS NAV */}
      <div style={styles.nav}>
        <div style={styles.logo}>🍏 Temka Store</div>
        <div style={styles.badge}>🛒 {cart.length}</div>
      </div>

      {/* HERO GLASS */}
      <div style={styles.hero}>
        <h1>Liquid Glass Store</h1>
        <p>iOS 18 style UI • Premium digital products</p>
      </div>

      {/* PRODUCTS */}
      <div style={styles.grid}>
        {products.map((p, i) => (
          <div
            key={p.id}
            style={styles.card}
            className="glass"
            onMouseMove={(e) => {
              const x = e.nativeEvent.offsetX;
              const y = e.nativeEvent.offsetY;
              e.currentTarget.style.transform =
                `perspective(1000px)
                rotateX(${(y - 100) / 15}deg)
                rotateY(${(x - 100) / 15}deg)
                scale(1.03)`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
            }}
          >
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <b>{p.price}$</b>

            <button style={styles.btn} onClick={() => add(p)}>
              Купити
            </button>
          </div>
        ))}
      </div>

      {/* CART GLASS */}
      <div style={styles.cart}>
        <h2>🛒 Кошик</h2>

        {cart.length === 0 ? (
          <p style={{ opacity: 0.5 }}>Порожньо</p>
        ) : (
          cart.map((item, i) => (
            <div key={i} style={styles.item}>
              <span>{item.title}</span>
              <button onClick={() => remove(i)} style={styles.remove}>✕</button>
            </div>
          ))
        )}

        <h3>💰 {total}$</h3>

        <button style={styles.pay} onClick={pay}>
          Оплатити Monobank
        </button>
      </div>

      {/* GLASS STYLE + RESPONSIVE */}
      <style>{`
        body {
          margin: 0;
          font-family: Arial;
          background: linear-gradient(135deg, #e0e0e0, #ffffff);
        }

        .glass {
          backdrop-filter: blur(18px);
          background: rgba(255,255,255,0.6);
          border: 1px solid rgba(255,255,255,0.4);
          box-shadow: 0 10px 40px rgba(0,0,0,0.1);
          transition: 0.3s ease;
        }

        button {
          transition: 0.3s ease;
        }

        button:hover {
          transform: scale(1.05);
        }

        @media (max-width: 768px) {
          .gridFix {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: 20,
  },

  nav: {
    position: "sticky",
    top: 10,
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 18px",
    borderRadius: 20,
    backdropFilter: "blur(20px)",
    background: "rgba(255,255,255,0.5)",
  },

  logo: {
    fontWeight: "bold",
  },

  badge: {
    fontSize: 18,
  },

  hero: {
    textAlign: "center",
    padding: "60px 10px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 20,
  },

  card: {
    padding: 20,
    borderRadius: 20,
    transformStyle: "preserve-3d",
  },

  btn: {
    marginTop: 10,
    width: "100%",
    padding: 10,
    borderRadius: 12,
    border: "none",
    background: "#000",
    color: "white",
  },

  cart: {
    marginTop: 30,
    padding: 20,
    borderRadius: 20,
    backdropFilter: "blur(20px)",
    background: "rgba(255,255,255,0.6)",
  },

  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: 6,
  },

  remove: {
    border: "none",
    background: "transparent",
    color: "red",
    cursor: "pointer",
  },

  pay: {
    marginTop: 10,
    width: "100%",
    padding: 14,
    borderRadius: 14,
    border: "none",
    background: "linear-gradient(90deg,#000,#444)",
    color: "white",
  },
};