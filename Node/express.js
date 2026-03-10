// const express = require('express');
// const app = express();

// app.get('/about', (req, res , next) => {

//   console.log(registerHome);
//    res.send("<h1>Ajay</h1>")
  
// });

// app.use((req , res , next )=>{
//     console.log("this is the 1st middleware");
//     res.send("<h1>arman00</h1>")
//     next()
// });





// const PORT = 8001;

// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });


const express = require('express');
const app = express();
app.get('/about', (req, res, next) => {
  const registerHome = ["Home1", "Home2"]; // Example variable
  console.log(registerHome);
  res.send("<h1>Ajay</h1>");
});

app.get('/contact', (req, res, next) => {
  const registerHome = ["Home1", "Home2"]; // Example variable
  console.log(registerHome);
  res.send("<h1>contact</h1>");
});

const PORT = 8001;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});