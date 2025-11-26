// Simple in-memory cache with TTL and max entries (LRU-ish behavior)
class Cache {
  constructor({ ttlMs = 10 * 60 * 1000, maxEntries = 100 } = {}) {
    this.ttlMs = ttlMs;
    this.maxEntries = maxEntries;
    this.map = new Map();
  }
  _now(){ return Date.now(); }
  _prune(){
    for(const [k,e] of this.map){
      if(e.expireAt <= this._now()) this.map.delete(k);
    }
    while(this.map.size > this.maxEntries){
      const first = this.map.keys().next().value;
      this.map.delete(first);
    }
  }
  set(key,value){
    const expireAt = this._now() + this.ttlMs;
    if(this.map.has(key)) this.map.delete(key);
    this.map.set(key,{value,expireAt,lastAccess:this._now()});
    this._prune();
  }
  get(key){
    this._prune();
    const e = this.map.get(key);
    if(!e) return null;
    if(e.expireAt <= this._now()){
      this.map.delete(key);
      return null;
    }
    e.lastAccess = this._now();
    this.map.delete(key);
    this.map.set(key,e);
    return e.value;
  }
  has(key){ return this.get(key) !== null; }
}
module.exports = Cache;
