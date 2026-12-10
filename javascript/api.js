window.ewApi=async function(path,method='GET',body){
 const options={method,credentials:'same-origin',headers:{'Accept':'application/json'}};
 if(method!=='GET'){options.headers['Content-Type']='application/json';options.headers['X-Explore-W']='1';options.body=JSON.stringify(body??{});}
 let response;try{response=await fetch('/api'+path,options);}catch{throw new Error('Cannot reach Explore-W server. Start both servers.');}
 const data=await response.json().catch(()=>({error:'Backend unavailable. Check port 5001.'}));
 if(!response.ok)throw Object.assign(new Error(data.error||'Request failed'),{status:response.status});return data;
};
