const bcrypt = require("bcryptjs");

const plaintextPassword = "admin123";
const hashedPassword = "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi";

bcrypt.compare(plaintextPassword, hashedPassword, (err, result) => {
  if (result) {
    console.log("Password matches!");
  } else {
    console.log("Password does not match!");
  }
});