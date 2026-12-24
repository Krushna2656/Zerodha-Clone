
import React from "react";

const Apps = () => {
  const apps = [
    {
      icon: "📊",
      name: "Market Analytics",
      description: "Analyze market trends, stock movements and price performance.",
      status: "Available",
      color: "#eaf2ff",
    },
    {
      icon: "📒",
      name: "Trading Journal",
      description: "Track your trading history, profits, losses and strategies.",
      status: "Coming Soon",
      color: "#fff3e5",
    },
    {
      icon: "🤖",
      name: "AI Trading Insights",
      description: "Get AI-powered market insights and trading analysis.",
      status: "Coming Soon",
      color: "#f0ebff",
    },
    {
      icon: "💼",
      name: "Portfolio Tracker",
      description: "Monitor your investments, holdings and portfolio performance.",
      status: "Available",
      color: "#e8f6ef",
    },
    {
      icon: "⚖️",
      name: "Risk Calculator",
      description: "Calculate risk, reward and position sizing before trading.",
      status: "Coming Soon",
      color: "#fff0f0",
    },
    {
      icon: "⭐",
      name: "Watchlist Manager",
      description: "Organize and monitor your favorite stocks in one place.",
      status: "Available",
      color: "#fff8e5",
    },
  ];

  return (
    <div
      style={{
        padding: "30px 35px",
        width: "100%",
        boxSizing: "border-box",
        backgroundColor: "#fff",
        minHeight: "100%",
      }}
    >
      <div style={{ marginBottom: "28px" }}>
        <h3 style={{ fontSize: "21px", fontWeight: "500", marginBottom: "7px" }}>
          Apps & Tools
        </h3>

        <p style={{ color: "#888", fontSize: "13px", margin: 0 }}>
          Explore tools to manage and improve your trading experience.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {apps.map((app, index) => (
          <div
            key={index}
            style={{
              padding: "22px",
              border: "1px solid #e9e9e9",
              borderRadius: "8px",
              backgroundColor: "#fff",
              minWidth: 0,
              transition: "all 0.2s ease",
              cursor: "default",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#b8cce8";
              e.currentTarget.style.boxShadow = "0 3px 12px rgba(0,0,0,0.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#e9e9e9";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "8px",
                backgroundColor: app.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "23px",
                marginBottom: "18px",
              }}
            >
              {app.icon}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "8px",
                marginBottom: "10px",
              }}
            >
              <h5 style={{ fontSize: "15px", fontWeight: "600", margin: 0 }}>
                {app.name}
              </h5>

              <span
                style={{
                  fontSize: "10px",
                  fontWeight: "500",
                  padding: "5px 8px",
                  borderRadius: "4px",
                  whiteSpace: "nowrap",
                  backgroundColor:
                    app.status === "Available" ? "#e9f6ee" : "#f2f2f2",
                  color:
                    app.status === "Available" ? "#16834a" : "#888",
                }}
              >
                {app.status}
              </span>
            </div>

            <p
              style={{
                color: "#888",
                fontSize: "13px",
                lineHeight: "1.6",
                minHeight: "42px",
                margin: 0,
              }}
            >
              {app.description}
            </p>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "28px",
          padding: "18px 22px",
          backgroundColor: "#f8f9fb",
          border: "1px solid #eee",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          gap: "15px",
        }}
      >
        <span style={{ fontSize: "23px" }}>🚀</span>

        <div>
          <h6 style={{ margin: "0 0 5px", fontWeight: "600", fontSize: "14px" }}>
            More tools are on the way
          </h6>

          <p style={{ margin: 0, color: "#888", fontSize: "12px" }}>
            LakshEx is continuously expanding with smarter analytics and trading features.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Apps;
