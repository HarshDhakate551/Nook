import express from "express";
import dotenv from "dotenv";
import chalk from "chalk";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3500;
app.get("/", (req, resp) => {
    resp.send("Hellow");
});
app.listen(PORT, () => {
    console.log(`\nThe backend is listening on PORT : ` + chalk.underline.bgYellow.black(`${PORT}`));
});
//# sourceMappingURL=index.js.map