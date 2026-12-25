import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../../config";

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // Automatically scroll to signup form when page opens
  useEffect(() => {
    const timer = setTimeout(() => {
      document.getElementById("signup-form")?.scrollIntoView({
        behavior: "instant",
        block: "start",
      });
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Signup API Integration
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    // Password confirmation validation
    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match!");
      setMessageType("danger");
      return;
    }

    try {
      setIsLoading(true);

      const response = await fetch(`${API_URL}/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          mobile: formData.mobile,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Signup failed");
      }

      setMessage("Account created successfully! Please login.");
      setMessageType("success");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

      // Reset form after successful signup
      setFormData({
        fullName: "",
        email: "",
        mobile: "",
        password: "",
        confirmPassword: "",
      });
    } catch (error) {
      console.log("Signup Error:", error);

      setMessage(error.message || "Something went wrong!");
      setMessageType("danger");
    } finally {
      setIsLoading(false);
    }
  };

  const investmentOptions = [
    {
      icon: "📈",
      name: "Stocks",
      description: "Invest in all exchange-listed securities",
    },
    {
      icon: "📊",
      name: "Mutual funds",
      description: "Invest in commission-free direct mutual funds",
    },
    {
      icon: "🏦",
      name: "IPO",
      description: "Apply to the latest IPOs instantly via UPI",
    },
    {
      icon: "📉",
      name: "Futures & options",
      description:
        "Hedge and mitigate market risk through simplified F&O trading",
    },
  ];

  const accountTypes = [
    {
      icon: "♙",
      name: "Individual Account",
      description: "Invest in equity, mutual funds and derivatives",
    },
    {
      icon: "♧",
      name: "HUF Account",
      description: "Make tax-efficient investments for your family",
    },
    {
      icon: "◎",
      name: "NRI Account",
      description: "Invest in equity, mutual funds, debentures, and more",
    },
    {
      icon: "♙",
      name: "Minor Account",
      description:
        "Teach your little ones about money & invest for their future with them",
    },
    {
      icon: "▥",
      name: "Corporate / LLP / Partnership",
      description: "Manage your business surplus and investments easily",
    },
  ];

  const faqs = [
    {
      question: "What documents are required to open a demat account?",
      answer:
        "You generally need your PAN card, Aadhaar card, bank account details and other required identity and address verification documents.",
    },
    {
      question: "Is Zerodha account opening free?",
      answer:
        "Account opening charges and applicable fees depend on the account type and current terms.",
    },
    {
      question:
        "Are there any AMC (Account Maintenance Charges) for a demat account?",
      answer:
        "Annual maintenance charges may apply depending on the account type and applicable terms.",
    },
    {
      question: "Can I open a demat account without a bank account?",
      answer:
        "A valid bank account is generally required to complete the account opening and verification process.",
    },
    {
      question: "What is a Basic Services Demat Account (BSDA)?",
      answer:
        "BSDA is a type of demat account designed to reduce maintenance charges for eligible investors.",
    },
    {
      question: "Can I open a demat and trading account using the mobile app?",
      answer:
        "Yes, account opening can be completed online using a supported mobile device.",
    },
  ];

  return (
    <div style={{ backgroundColor: "#fff", color: "#424242" }}>
      {/* SECTION 1 - SIGNUP HERO */}

      <section className="container py-4" style={{ maxWidth: "1140px" }}>
        <div className="text-center mb-5">
          <h2 style={{ fontSize: "30px", fontWeight: "500" }}>
            Open a free demat and trading account online
          </h2>

          <p
            style={{
              fontSize: "20px",
              color: "#858585",
              marginTop: "22px",
            }}
          >
            Start investing brokerage free and join a community of 1.8+ crore
            investors and traders
          </p>
        </div>

        <div className="row align-items-center py-4">
          {/* LEFT IMAGE */}

          <div className="col-lg-7 text-center mb-4 mb-lg-0">
            <img
              src="/media/homeHero.png"
              alt="Trading platform"
              style={{
                width: "100%",
                maxWidth: "550px",
                height: "auto",
              }}
            />
          </div>

          {/* RIGHT SIGNUP FORM */}

          <div className="col-lg-5">
            <div
              id="signup-form"
              style={{
                maxWidth: "440px",
                margin: "auto",
                scrollMarginTop: "100px",
              }}
            >
              <h3 style={{ fontSize: "27px", marginBottom: "8px" }}>
                Signup now
              </h3>

              <p style={{ color: "#999", marginBottom: "25px" }}>
                Or track your existing application
              </p>

              <form onSubmit={handleSubmit}>
                {/* SUCCESS / ERROR MESSAGE */}

                {message && (
                  <div className={`alert alert-${messageType}`} role="alert">
                    {message}
                  </div>
                )}

                <div className="mb-3">
                  <input
                    type="text"
                    name="fullName"
                    className="form-control"
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    style={{ height: "48px" }}
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{ height: "48px" }}
                  />
                </div>

                <div className="mb-3">
                  <div className="input-group">
                    <span className="input-group-text">🇮🇳 +91</span>

                    <input
                      type="tel"
                      name="mobile"
                      className="form-control"
                      placeholder="Mobile Number"
                      value={formData.mobile}
                      onChange={handleChange}
                      pattern="[0-9]{10}"
                      maxLength="10"
                      required
                      style={{ height: "48px" }}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Create Password"
                    value={formData.password}
                    onChange={handleChange}
                    minLength="8"
                    required
                    style={{ height: "48px" }}
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="password"
                    name="confirmPassword"
                    className="form-control"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    minLength="8"
                    required
                    style={{ height: "48px" }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={isLoading}
                  style={{
                    height: "52px",
                    backgroundColor: "#387ed1",
                    border: "none",
                    borderRadius: "3px",
                    fontSize: "18px",
                  }}
                >
                  {isLoading ? "Creating Account..." : "Create Account"}
                </button>
              </form>

              <p
                style={{
                  fontSize: "13px",
                  color: "#858585",
                  marginTop: "25px",
                  lineHeight: "1.7",
                }}
              >
                By proceeding, you agree to the Zerodha{" "}
                <a href="#terms">terms</a> &{" "}
                <a href="#privacy">privacy policy</a>.
              </p>

              <hr />

              <p style={{ fontSize: "14px" }}>
                Already have an account?{" "}
                <Link to="/login" style={{ color: "#387ed1" }}>
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 - ALREADY HAVE ACCOUNT */}

      <section className="container text-center py-5">
        <h2 style={{ fontSize: "28px", fontWeight: "400" }}>
          Already have a demat account?
        </h2>

        <p style={{ color: "#858585", fontSize: "18px", marginTop: "18px" }}>
          Move your holdings to Zerodha and we'll cover your transfer costs, up
          to ₹500, <a href="#learn-more">learn more.</a>
        </p>
      </section>

      {/* SECTION 3 - INVESTMENT OPTIONS */}

      <section className="container py-5" style={{ maxWidth: "1050px" }}>
        <h2 className="text-center mb-5" style={{ fontSize: "28px" }}>
          Investment options with Zerodha demat account
        </h2>

        <div className="row">
          {investmentOptions.map((item, index) => (
            <div className="col-md-6 mb-5" key={index}>
              <div className="d-flex align-items-center">
                <div
                  style={{
                    width: "125px",
                    minWidth: "125px",
                    textAlign: "center",
                    fontSize: "42px",
                    color: "#387ed1",
                  }}
                >
                  {item.icon}
                </div>

                <div className="ps-3">
                  <h4 style={{ fontSize: "21px", marginBottom: "12px" }}>
                    {item.name}
                  </h4>

                  <p
                    style={{
                      fontSize: "17px",
                      color: "#858585",
                      lineHeight: "1.7",
                      margin: 0,
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-3">
          <a
            href="#signup-form"
            className="btn btn-primary px-5 py-3"
            style={{ backgroundColor: "#387ed1" }}
          >
            Explore Investments
          </a>
        </div>
      </section>

      {/* SECTION 4 - ACCOUNT TYPES */}

      <section className="container py-5" style={{ maxWidth: "1140px" }}>
        <h2 className="text-center mb-5" style={{ fontSize: "28px" }}>
          Explore different account types
        </h2>

        <div className="row">
          {accountTypes.map((item, index) => (
            <div className="col-md-6 col-lg-4 mb-4" key={index}>
              <div
                style={{
                  border: "1px solid #e5e5e5",
                  borderRadius: "5px",
                  minHeight: "190px",
                  padding: "30px 25px",
                }}
              >
                <div className="d-flex align-items-center mb-4">
                  <span
                    style={{
                      color: "#387ed1",
                      backgroundColor: "#eff6ff",
                      borderRadius: "50%",
                      width: "38px",
                      height: "38px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "22px",
                      marginRight: "12px",
                    }}
                  >
                    {item.icon}
                  </span>

                  <h5 style={{ fontSize: "18px", margin: 0 }}>{item.name}</h5>
                </div>

                <p
                  style={{
                    color: "#858585",
                    fontSize: "16px",
                    lineHeight: "1.8",
                    margin: 0,
                  }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5 - FAQ */}

      <section
        className="container py-5"
        style={{
          maxWidth: "1140px",
          borderTop: "1px solid #eee",
        }}
      >
        {faqs.map((item, index) => (
          <details
            key={index}
            style={{
              borderBottom: "1px solid #e5e5e5",
              padding: "20px 0",
              cursor: "pointer",
            }}
          >
            <summary
              style={{
                fontSize: "17px",
                fontWeight: "500",
                color: "#424242",
              }}
            >
              {item.question}
            </summary>

            <p
              style={{
                color: "#858585",
                fontSize: "15px",
                lineHeight: "1.8",
                marginTop: "18px",
              }}
            >
              {item.answer}
            </p>
          </details>
        ))}
      </section>

      {/* SECTION 6 - BOTTOM SIGNUP CTA */}

      <section className="container text-center py-5">
        <h2 style={{ fontSize: "32px", fontWeight: "400" }}>
          Open a Zerodha account
        </h2>

        <p
          style={{
            color: "#858585",
            fontSize: "19px",
            marginTop: "25px",
          }}
        >
          Simple and intuitive apps · ₹0 for investments · ₹20 for intraday and
          F&O trades.
        </p>

        <a
          href="#signup-form"
          className="btn btn-primary mt-3 px-5 py-3"
          style={{
            backgroundColor: "#387ed1",
            border: "none",
            fontSize: "18px",
          }}
        >
          Signup for free
        </a>
      </section>
    </div>
  );
}

export default Signup;
