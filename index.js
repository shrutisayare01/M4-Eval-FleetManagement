const express=require('express');
const logger =require('./middlewares/logger.middleware');
const app =express();

app.use(express.json());
app.use(logger);

app.use('/users',require('/.routes/user.routes'));
app.use('/vehicle'),require('/.routes/user.routes');
app.use('/trips',require('/.routes/user.routes'));

app.get('/analytics',async(req,res)=>{

    const supabase=require('./config/supabase');
    const {count:c}=await supabase.from('users').select('*',{count:'exact',head:true}).eq('role','customer');
    const {count:o}=await supabase.from('users').select('*',{count:'exact',head:true}).eq('role','owner');
    const {count:d}=await supabase.from('users').select('*',{count:'exact',head:true}).eq('role','driver');
    const {count:v}=await supabase.from('vehicles').select('*',{count:'exact',head:true});
    const {count:t}=await supabase.from('trips').select('*',{count:'exact',head:'true'});
    res.json({total_customers:c,total_owners:o,total_drivers:d,total_trips:t});

});

app.use((req, res)=>res.status(404).send("This Request is not found"));
app.listen(3000, ()=>console.log("Server Live on 3000"));
