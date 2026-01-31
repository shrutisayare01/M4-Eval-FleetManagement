const supabase=require('../config/supabase');
expots.createTrip=async(req,res)=>{
    const {vehicle_id,passengers}=req.body;
    const {data:v}=await supabase.from('vehicles').select('*').eq('id',vehicle_id).single();

    if(!v||!v.isAvailable) return res.status(400).json({error:"Capacity exceeded"});
    const {data:trip}=await supabase.from('trips').insert([req.body]).select();
    await supabase.from('vehicles').update({isAvailable:false}).eq('id',vehicle_id);
    res.status(201).json(trip);

    exports.endTrip=async(req,res)=>{
        const {tripId}=req.params;
        const {data:trip}=await supabase.from('trips').select('*,vehicles(rate_per_km)').eq('id',tripId).single();
        const cost=trip.distance_km * trip.vehicles.rate_per_km;
        await supabase.from('trips').update({isCompleted:true,tripCost:cost}).eq('id',tripId);
        await supabase.from('vehicles').update({isAvailable:true}).eq('id',trip.vehicle_id);
        res.json({message:"Trip ended",cost});
    };

}

    const {count:c}=await supabase.from('users').select('*',{count:'exact