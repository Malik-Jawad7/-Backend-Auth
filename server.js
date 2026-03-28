const app = require("./src/app");
const connectdb = require("./src/db/db");
const newschema = require("./src/model/models");
const router = require('./src/routes/Route')
connectdb();

app.listen(3000, () => {
  console.log("Mari jan kasi ho");
});
