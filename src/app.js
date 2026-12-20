const express = require('express');
const app = express();

app.use(express.json()); // or body-parser 

const users = [];
 
// get 
app.get('/hello',(req, res) => {
    res.send('Hello sir ');
})
app.get('/users' , (req, res) => { 
    if(users.length == 0){
        res.status(404).send('No users found ! ')
        return;
    }else{
        res.status(200).send(users)
    }
})

// post 
app.post('/users' , (req, res) => {
    const user = req.body;
    const findUser = users.findIndex((x) => x.id == user.id)
    if(findUser !== -1 ){
        res.status(400).send('user alredy exists!')
        return
    }
    console.log(req.body) 
    users.push(user)
    res.send("Created!")
})
// Delete
app.delete('/users/:id', (req, res) => {
    const id = req.params.id;

    const findUserIndex = users.findIndex((x) => x.id == id);

    if (findUserIndex === -1) {
        res.status(404).send('User not found!');
        return;
    }

    users.splice(findUserIndex, 1);

    res.status(200).send('User deleted successfully');
})

// put or patch
app.put('/users/:id' , (req, res) => {
    const id = req.params.id;
    const findUser = users.findIndex((x) => x.id == id)
    if(findUser === -1){
        res.status(404).send('user not found')
        return
    }else{
        users[findUser].name = req.body.name;
        users[findUser].age = req.body.age;
        res.status(200).send(users[findUser])
    }
})
app.listen(3000,() => {
    console.log("started prot 3000")
})
