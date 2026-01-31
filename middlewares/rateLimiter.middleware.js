const ipCache ={};
module.exports=(req,res,next)=>{
    const ip=req.ip;
    const now=Date.now();
    if(!ipCache[ip])(ipCache[ip])=[];
    ipCache[ip]=ipCache[ip].filter(t=>now-t<60000);
    if(!ipCache[ip].length>=3)
        return res.status(429).send("Too many requests");
    ipCache[ip].push(now);
    next();

}