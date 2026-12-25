require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { FundsModel } = require("./model/FundsModel");
const { UserModel } = require("./model/UserModel");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const { authMiddleware } = require("./middleware/authMiddleware");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();
app.use(bodyParser.json());
app.use(cookieParser());

const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  process.env.FRONTEND_URL,
  process.env.DASHBOARD_URL,
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

const bcrypt = require("bcrypt");

// SIGNUP API
app.post("/signup", async (req, res) => {
  try {
    const { fullName, email, mobile, password } = req.body;

    // Validate required fields
    if (!fullName || !email || !mobile || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid email address",
      });
    }

    // Validate password length
    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters",
      });
    }

    // Check existing user
    const existingUser = await UserModel.findOne({
      email: email.trim().toLowerCase(),
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const newUser = new UserModel({
      fullName,
      email,
      mobile,
      password: hashedPassword,
    });

    await newUser.save();

    return res.status(201).json({
      message: "Signup successful",
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        mobile: newUser.mobile,
      },
    });
  } catch (error) {
    console.log("Signup Error:", error);

    // Handle duplicate email index error
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    return res.status(500).json({
      message: "Signup failed. Please try again.",
    });
  }
});

// LOGIN API
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // Find user
    const user = await UserModel.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Generate JWT
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    // Set HttpOnly cookie
    const isProduction = process.env.NODE_ENV === "production";

    res.cookie("token", token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        mobile: user.mobile,
      },
    });
  } catch (error) {
    console.log("Login Error:", error);

    return res.status(500).json({
      message: "Login failed. Please try again.",
    });
  }
});

app.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await UserModel.findById(req.userId).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "User authenticated successfully",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        mobile: user.mobile,
      },
    });
  } catch (error) {
    console.log("Me API Error:", error);

    return res.status(500).json({
      message: "Unable to fetch user details",
    });
  }
});

app.post("/logout", (req, res) => {
  const isProduction = process.env.NODE_ENV === "production";

  res.clearCookie("token", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
  });

  return res.status(200).json({
    message: "Logout successful",
  });
});

//app.get('/addHoldings', async(req, res) => {
//   let tempHoldings = [
//   {
//     name: "BHARTIARTL",
//     qty: 2,
//     avg: 538.05,
//     price: 541.15,
//     net: "+0.58%",
//     day: "+2.99%",
//   },
//   {
//     name: "HDFCBANK",
//     qty: 2,
//     avg: 1383.4,
//     price: 1522.35,
//     net: "+10.04%",
//     day: "+0.11%",
//   },
//   {
//     name: "HINDUNILVR",
//     qty: 1,
//     avg: 2335.85,
//     price: 2417.4,
//     net: "+3.49%",
//     day: "+0.21%",
//   },
//   {
//     name: "INFY",
//     qty: 1,
//     avg: 1350.5,
//     price: 1555.45,
//     net: "+15.18%",
//     day: "-1.60%",
//     isLoss: true,
//   },
//   {
//     name: "ITC",
//     qty: 5,
//     avg: 202.0,
//     price: 207.9,
//     net: "+2.92%",
//     day: "+0.80%",
//   },
//   {
//     name: "KPITTECH",
//     qty: 5,
//     avg: 250.3,
//     price: 266.45,
//     net: "+6.45%",
//     day: "+3.54%",
//   },
//   {
//     name: "M&M",
//     qty: 2,
//     avg: 809.9,
//     price: 779.8,
//     net: "-3.72%",
//     day: "-0.01%",
//     isLoss: true,
//   },
//   {
//     name: "RELIANCE",
//     qty: 1,
//     avg: 2193.7,
//     price: 2112.4,
//     net: "-3.71%",
//     day: "+1.44%",
//   },
//   {
//     name: "SBIN",
//     qty: 4,
//     avg: 324.35,
//     price: 430.2,
//     net: "+32.63%",
//     day: "-0.34%",
//     isLoss: true,
//   },
//   {
//     name: "SGBMAY29",
//     qty: 2,
//     avg: 4727.0,
//     price: 4719.0,
//     net: "-0.17%",
//     day: "+0.15%",
//   },
//   {
//     name: "TATAPOWER",
//     qty: 5,
//     avg: 104.2,
//     price: 124.15,
//     net: "+19.15%",
//     day: "-0.24%",
//     isLoss: true,
//   },
//   {
//     name: "TCS",
//     qty: 1,
//     avg: 3041.7,
//     price: 3194.8,
//     net: "+5.03%",
//     day: "-0.25%",
//     isLoss: true,
//   },
//   {
//     name: "WIPRO",
//     qty: 4,
//     avg: 489.3,
//     price: 577.75,
//     net: "+18.08%",
//     day: "+0.32%",
//   },
// ];

// tempHoldings.forEach((item) => {
//   let newHolding = new HoldingsModel({
//     name: item.name,
//     qty: item.qty,
//     avg: item.avg,
//     price: item.price,
//     net: item.net,
//     day: item.day,
//   });

//   newHolding.save();
// });
// res.send("Done");
// });

// app.get("/addPositions", async (req, res) => {
//   let tempPositions = [
//     {
//       product: "CNC",
//       name: "EVEREADY",
//       qty: 2,
//       avg: 316.27,
//       price: 312.35,
//       net: "+0.58%",
//       day: "-1.24%",
//       isLoss: true,
//     },
//     {
//       product: "CNC",
//       name: "JUBLFOOD",
//       qty: 1,
//       avg: 3124.75,
//       price: 3082.65,
//       net: "+10.04%",
//       day: "-1.35%",
//       isLoss: true,
//     },
//   ];

//   tempPositions.forEach((item) => {
//     let newPosition = new PositionsModel({
//       product: item.product,
//       name: item.name,
//       qty: item.qty,
//       avg: item.avg,
//       price: item.price,
//       net: item.net,
//       day: item.day,
//       isLoss: item.isLoss,
//     });

//     newPosition.save();
//   });
//   res.send("Done");
// });

app.get("/allHoldings", async (req, res) => {
  let allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/allPositions", async (req, res) => {
  let allPositions = await PositionsModel.find({});
  res.json(allPositions);
});

// app.post("/newOrder", async (req, res) => {
//   let newOrder = new OrdersModel({
//     name: req.body.name,
//     qty: req.body.qty,
//     price: req.body.price,
//     mode: req.body.mode,
//   });

//   newOrder.save();
//   res.send("Order Saved");
// });

app.post("/newOrder", async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const name = req.body.name?.trim().toUpperCase();
    const qty = Number(req.body.qty);
    const price = Number(req.body.price);
    const mode = req.body.mode?.toUpperCase();

    // VALIDATION
    if (
      !name ||
      !Number.isInteger(qty) ||
      qty <= 0 ||
      !Number.isFinite(price) ||
      price <= 0 ||
      !["BUY", "SELL"].includes(mode)
    ) {
      return res.status(400).json({
        message: "Invalid order details",
      });
    }

    let result;

    await session.withTransaction(async () => {
      // FIND FUNDS
      let funds = await FundsModel.findOne().session(session);

      if (!funds) {
        const createdFunds = await FundsModel.create(
          [
            {
              availableBalance: 1000000,
              openingBalance: 1000000,
              usedMargin: 0,
            },
          ],
          { session },
        );

        funds = createdFunds[0];
      }

      const totalAmount = qty * price;

      // BUY ORDER
      if (mode === "BUY") {
        if (funds.availableBalance < totalAmount) {
          const error = new Error("Insufficient funds");
          error.statusCode = 400;
          throw error;
        }

        let holding = await HoldingsModel.findOne({ name }).session(session);

        if (holding) {
          const oldQty = holding.qty;
          const oldAvg = holding.avg;

          const newQty = oldQty + qty;

          holding.avg = (oldQty * oldAvg + qty * price) / newQty;

          holding.qty = newQty;
          holding.price = price;

          await holding.save({ session });
        } else {
          holding = new HoldingsModel({
            name,
            qty,
            avg: price,
            price,
            net: "+0.00%",
            day: "+0.00%",
          });

          await holding.save({ session });
        }

        funds.availableBalance -= totalAmount;
        await funds.save({ session });
      }

      // SELL ORDER
      else if (mode === "SELL") {
        let holding = await HoldingsModel.findOne({ name }).session(session);

        if (!holding) {
          const error = new Error("You do not own this stock");
          error.statusCode = 400;
          throw error;
        }

        if (holding.qty < qty) {
          const error = new Error(`You own only ${holding.qty} shares`);
          error.statusCode = 400;
          throw error;
        }

        holding.qty -= qty;

        if (holding.qty === 0) {
          await HoldingsModel.deleteOne({ _id: holding._id }, { session });
        } else {
          holding.price = price;
          await holding.save({ session });
        }

        funds.availableBalance += totalAmount;
        await funds.save({ session });
      }

      // SAVE ORDER
      const newOrder = new OrdersModel({
        name,
        qty,
        price,
        mode,
      });

      await newOrder.save({ session });

      result = {
        message: `${mode} order successful`,
        name,
        qty,
        price,
        totalAmount,
        availableBalance: funds.availableBalance,
      };
    });

    res.status(201).json(result);
  } catch (error) {
    console.log("Order Error:", error);

    res.status(error.statusCode || 500).json({
      message: error.message || "Order failed",
    });
  } finally {
    await session.endSession();
  }
});

app.get("/allOrders", async (req, res) => {
  try {
    const allOrders = await OrdersModel.find({}).sort({ _id: -1 });
    res.json(allOrders);
  } catch (error) {
    console.log("Orders Fetch Error:", error);
    res.status(500).json({
      message: "Unable to fetch orders",
    });
  }
});

app.get("/funds", async (req, res) => {
  try {
    let funds = await FundsModel.findOne();

    if (!funds) {
      funds = await FundsModel.create({
        availableBalance: 1000000,
        openingBalance: 1000000,
        usedMargin: 0,
      });
    }

    res.json(funds);
  } catch (error) {
    console.log("Funds Error:", error);
    res.status(500).json({
      message: "Unable to fetch funds",
    });
  }
});

// Fetch historical stock market data
app.get("/market-data", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.tejhq.dev/v1/adjusted/nse/RELIANCE?from=2026-01-01&to=2026-12-22",
      {
        headers: {
          Authorization: `Bearer ${process.env.TEJHQ_API_KEY}`,
        },
      },
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    res.json(data);
  } catch (error) {
    console.log("Market Data Error:", error);
    res.status(500).json({ message: "Unable to fetch market data" });
  }
});

// CONNECT DATABASE AND START SERVER
mongoose
  .connect(uri)
  .then(() => {
    console.log("DB Connected");

    app.listen(PORT, () => {
      console.log(`App started on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error);
  });
