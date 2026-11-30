// Public Stripe links only. No secret keys. Change standardTier to professional after founders sell out.
const standardTier = 'founders';
const products = {"founders": "https://buy.stripe.com/7sYcN7ctw0EvesG4a318c02", "professional": "https://buy.stripe.com/6oUeVf514fzpacq5e718c01", "executive": "https://buy.stripe.com/9B6eVf2SWcnd0BQgWP18c00"};
const names = {founders:'Founders Access — $97',professional:'Professional Access — $147',executive:'Executive Access — $247'};
const panel=document.querySelector('#checkout'), accept=document.querySelector('#acceptTerms'), go=document.querySelector('#stripeGo'), status=document.querySelector('#checkoutStatus');
let selected=null;
function update(){const enabled=Boolean(selected&&accept.checked);go.setAttribute('aria-disabled',String(!enabled));if(enabled){go.href=products[selected];status.textContent='Continuarás al checkout seguro de Stripe.';}else{go.removeAttribute('href');status.textContent='Acepta las condiciones para continuar.';}}
for(const button of document.querySelectorAll('.buy')){const tier=button.dataset.tier;if(tier!=='executive'&&tier!==standardTier){button.disabled=true;button.textContent=tier==='professional'?'Próximamente':'Oferta finalizada';button.nextElementSibling.hidden=false;button.nextElementSibling.textContent=tier==='professional'?'Disponible al finalizar la oferta fundadora.':'Oferta fundadora finalizada.';}button.addEventListener('click',()=>{selected=tier;accept.checked=false;panel.hidden=false;document.querySelector('#selectedTitle').textContent=names[tier];update();panel.scrollIntoView({behavior:'smooth',block:'center'});accept.focus({preventScroll:true});});}
accept.addEventListener('change',update);document.querySelector('#closeCheckout').addEventListener('click',()=>{selected=null;accept.checked=false;update();panel.hidden=true;document.querySelector('#comprar').scrollIntoView();});
if(standardTier==='professional')document.querySelector('#heroBuy').textContent='Ver accesos desde $147';
