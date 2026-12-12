// Only non-sensitive temporary search state is persisted; authentication and bookings live in MySQL.
export function readJSON(key,fallback){try{return JSON.parse(sessionStorage.getItem(key))??fallback;}catch{return fallback;}}
export function writeJSON(key,value){sessionStorage.setItem(key,JSON.stringify(value));}
export function readString(key,fallback=''){return sessionStorage.getItem(key)??fallback;}
export function writeString(key,value){sessionStorage.setItem(key,value);}
export function removeKey(key){sessionStorage.removeItem(key);}
export function toggleId(ids,id){return ids.includes(id)?ids.filter(x=>x!==id):[...ids,id];}
export function selectForBooking(item){window.location.href='booking.html#/booking/'+encodeURIComponent(item.id);}
