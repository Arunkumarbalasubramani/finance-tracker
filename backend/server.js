
const express=require('express');
const cors=require('cors');
const app=express();
app.use(cors());
app.use(express.json());
let transactions=[];
app.get('/api/transactions',(req,res)=>res.json(transactions));
app.post('/api/transactions',(req,res)=>{const t={id:Date.now(),...req.body};transactions.push(t);res.json(t);});
app.delete('/api/transactions/:id',(req,res)=>{transactions=transactions.filter(t=>String(t.id)!==req.params.id);res.json({ok:true});});
app.listen(5000);
