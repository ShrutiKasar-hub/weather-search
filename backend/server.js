// server.js
const express=require('express');
const axios=require('axios');
const path=require('path');
const Cache=require('./cache');
const cors=require('cors');
const morgan=require('morgan');
const app=express();
const PORT=process.env.PORT||3000;
const cache=new Cache({});
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use(express.static(path.join(__dirname,'..','frontend')));
async function fetchVendor(city){
  const key=process.env.OPENWEATHERMAP_API_KEY;
  if(!key) throw new Error("NO_API_KEY");
  const url=`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${key}`;
  return (await axios.get(url)).data;
}
function extract(v){
  return {
    city:v.name,country:v.sys?.country,coordinates:v.coord,
    weather:(v.weather||[]).map(w=>({main:w.main,description:w.description,icon:w.icon})),
    temperature:{current:v.main?.temp,feels_like:v.main?.feels_like,min:v.main?.temp_min,max:v.main?.temp_max,pressure:v.main?.pressure,humidity:v.main?.humidity},
    visibility:v.visibility,wind:v.wind,clouds:v.clouds,timezone:v.timezone,
    sunrise:v.sys?.sunrise,sunset:v.sys?.sunset
  };
}
app.get('/api/weather', async(req,res)=>{
  const city=(req.query.city||'').trim();
  if(!city) return res.status(400).json({error:"city required"});
  const key=city.toLowerCase();
  const c=cache.get(key);
  if(c) return res.json({cached:true,cacheKey:key,requestedAt:new Date(),data:c.extracted,raw:c.raw});
  try{
    const data=await fetchVendor(city);
    const extracted=extract(data);
    cache.set(key,{extracted,raw:data});
    res.json({cached:false,cacheKey:key,requestedAt:new Date(),data:extracted,raw:data});
  }catch(e){
    return res.status(500).json({error:"fetch failed"});
  }
});
app.listen(PORT,()=>console.log("running "+PORT));
