document.getElementById('searchForm').onsubmit=async(e)=>{
e.preventDefault();
const city=document.getElementById('cityInput').value;
const r=await fetch('/api/weather?city='+encodeURIComponent(city));
const j=await r.json();
document.getElementById('status').innerText=j.cached?'Cached':'Fetched';
document.getElementById('location').innerText=j.data.city;
document.getElementById('raw').innerText=JSON.stringify(j,null,2);
document.getElementById('result').classList.remove('hidden');
};