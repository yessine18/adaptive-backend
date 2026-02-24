const express = require("express");
const app = express();

app.use(express.json());

// Endpoint Outlook will call
app.post("/incident", (req, res) => {
    console.log("Incoming card submission:");
    console.log(req.body);

    // Always respond 200 to Outlook
    res.status(200).json({
        message: "Received successfully",
        received: req.body
    });
});

// Default homepage
app.get("/", (req, res) => {
    res.send("Adaptive Card Backend is running.");
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});
