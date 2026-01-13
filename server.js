const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let submissions = []; // temporary storage

// GET home page
app.get("/", (req, res) => {
    res.render("index", { error: null });
});

// POST form submission
app.post("/submit", (req, res) => {
    const { username, email, age, password, message, gender } = req.body;

    let errorMessage = "";

    // Server-side validation
    if (!username || username.length < 3) {
        errorMessage = "Username must be at least 3 characters long.";
    } else if (!email.includes("@")) {
        errorMessage = "Enter a valid email address.";
    } else if (isNaN(age) || age < 1) {
        errorMessage = "Age must be a valid number.";
    } else if (!password || password.length < 6) {
        errorMessage = "Password must be at least 6 characters long.";
    } else if (!message) {
        errorMessage = "Message cannot be empty.";
    } else if (!gender) {
        errorMessage = "Please select gender.";
    }

    if (errorMessage) {
        return res.render("index", { error: errorMessage });
    }

    // Store validated data
    submissions.push({
        username,
        email,
        age,
        message,
        gender
    });

    res.render("success", { username });
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
