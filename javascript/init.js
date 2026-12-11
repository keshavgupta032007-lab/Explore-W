(function(){
 try{if(localStorage.getItem('exploreW_theme')==='dark')document.documentElement.setAttribute('data-theme','dark');
 for(const k of ['exploreW_users','exploreW_currentUser','exploreW_bookings','exploreW_favorites','exploreW_rememberedEmail'])localStorage.removeItem(k);
 }catch{}
 const page=location.pathname.split('/').pop();const publicPage=['login.html','signup.html'].includes(page);
 if(!publicPage)document.documentElement.style.visibility='hidden';
 window.ewSession=window.ewApi('/auth/me').then(user=>{
  if(publicPage){location.replace('index.html');return null;}
  const update=()=>{document.querySelectorAll('a[href="login.html"].nav-login, a[href="login.html"].login').forEach(link=>{link.href='profile.html';link.textContent='Profile';});document.documentElement.style.visibility='';};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',update,{once:true});else update();return user;
 }).catch(error=>{if(!publicPage){if(error.status!==401)sessionStorage.setItem('ew_login_error',error.message);location.replace('login.html');}return null;});
})();
