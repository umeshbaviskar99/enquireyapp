const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

app.use(express.json());
app.use(cors());

app.post("/sm", (req, res) => {

    let name = req.body.name;
    let phone = req.body.phone;
    let enquiry = req.body.enquiry;

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "umeshbaviskar1999@gmail.com",
            pass: "rikcgndvmjlxmosd"
        }
    });

    let mail = {
        from: "umeshbaviskar1999@gmail.com",
        to: "bavaskar73@gmail.com",
        subject: "Enquiry from " + name,
        text: "Phone = " + phone + "\nEnquiry = " + enquiry
    };

    transporter.sendMail(mail, (error, response) => {
        if (error)
            res.send(error);
        else
            res.send("We will get back to you.");
    });

});

app.listen(9002, () => {
    console.log("Ready @ 9002");
});