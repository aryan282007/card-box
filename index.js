const express = require('express');
const path = require('node:path');
const app = express();
const userModel = require("./models/user");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname,"public")));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
  res.render("index");
});

app.get('/read', async (req, res) => {
  try {
    let allUsers = await userModel.find();
    res.render("read", { users: allUsers });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error fetching users');
  }
});

app.get('/delete/:id', async (req, res) => {
  try {
    await userModel.findByIdAndDelete(req.params.id);
    res.redirect('/read');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error fetching users');
  }
});

app.get('/edit/:id', async (req, res) => {
  try {
   let user = await userModel.findOne({_id : req.params.id});
   console.log(user)
    res.render("edit",{user});
  } catch (error) {
    console.error(error);
    res.status(500).send('Error fetching users');
  }
});

app.post('/create', async (req, res) => {
   console.log(req.body);
   let {name, email, image} = req.body;

   try {
     let createUser = await userModel.create({
       name,
       email,
       image
     });
     
     console.log(createUser);
     res.redirect('/read');
   } catch (error) {
     console.error(error);
     res.status(500).send('Error creating user');
   }
});

app.post('/update/:id', async (req, res) => {
   console.log(req.body);
   let {name, email, image} = req.body;
     let user = await userModel.findOneAndUpdate({_id : req.params.id},{name,email,image});
     console.log(user);
     res.redirect('/read');

});

app.listen(3000, () => {
  console.log('Example app listening on port 3000!');
});
