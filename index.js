const express=require("express");
const app=express();
app.use(express.json());
app.get("/",(req,res)=>{
    res.send("server running");
});
app.listen(3000,()=>{console.log("server started on port 3000")});
let users=[]

app.post("/register", (req, res) => {
  console.log(req.body); // 

  const { username, password } = req.body;

  users.push({ username, password });
  res.json({ message: "user registered successfully" });
});