const app = require("./app");

const PORT = process.env.PORT || 5000;
const createAdmin = require("./api/seed/adminSeed");

createAdmin();
app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:5000`);
});