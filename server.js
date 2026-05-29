const express = require('express');

const mysql = require('mysql2');

const cors = require('cors');

const app = express();

app.use(cors());

app.use(express.json());

const db = mysql.createConnection({

    host:'localhost',

    user:'root',

    password:'utra3400',

    database:'shine'

});

db.connect((err)=>{

    if(err){

        console.log(err);

    }

    else{

        console.log('MySQL conectado ✨');

    }

});

app.get('/',(req,res)=>{

    res.send('Backend funcionando ✨');

});

app.listen(3000,()=>{

    console.log('Servidor rodando ✨');

});