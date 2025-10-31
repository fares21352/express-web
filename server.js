const express = require("express");
const path = require("path");
const app = express();

const checkWorkingHours = (req, res, next) => {
    const date = new Date();
    const day = date.getDay();
    const hour = date.getHours();

    const isWorkingDay = day >= 1 && day <= 5;
    const isWorkingHour = hour >= 9 && hour < 17;

    if (isWorkingDay && isWorkingHour) {
        next();
    } else {
        res.send(
            "<h1 style='text-align:center;margin-top:20%'>Sorry 😔<br>Our website is only available Monday–Friday, 9:00–17:00.</h1>"
        );
    }
};

app.use(checkWorkingHours);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.render("home");
});

app.get("/services", (req, res) => {
    res.render("services");
});

app.get("/contact", (req, res) => {
    res.render("contact");
});


const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
