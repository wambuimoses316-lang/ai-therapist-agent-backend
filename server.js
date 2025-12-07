const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Backend is running" });
});

// Mock chat sessions endpoint
app.post("/chat/sessions", (req, res) => {
  console.log("Received:", req.body);
  res.json({
    id: "session-" + Date.now(),
    createdAt: new Date().toISOString(),
    userId: "user-123",
    messages: []
  });
});

// Mock messages endpoint
app.post("/chat/sessions/:sessionId/messages", (req, res) => {
  res.json({
    id: "msg-" + Date.now(),
    sessionId: req.params.sessionId,
    content: req.body.content,
    role: "user",
    createdAt: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});
