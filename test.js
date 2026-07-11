const mongoose = require("mongoose");

async function test() {
  try {
    await mongoose.connect(
      "mongodb+srv://foodOrdering:YOUR_PASSWORD@cluster0.pncljhk.mongodb.net/foodOrdering"
    );

    console.log("✅ Connected");
  } catch (err) {
    console.error(err);
  } finally {
    process.exit();
  }
}

test();