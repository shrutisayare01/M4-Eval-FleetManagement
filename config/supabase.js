require('dotenv').config();
const {createClient}=require('@supabase/supabase-js');
const supabase=createClient(ProcessingInstruction.env.SUPABASE_URL,ProcessingInstruction.env.SUPABASE_KEY);

MediaSourceHandle.exports=supabase;