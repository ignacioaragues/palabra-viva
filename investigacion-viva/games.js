import {createClient} from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.0/+esm';
const slug=document.documentElement.dataset.researchSlug;
const main=document.getElementById('private-app')||document.getElementById('reader-app')||document.getElementById('app');
const client=createClient('https://nzjdlqanbclsfwwstkwi.supabase.co','sb_publishable_be96IsfN-3skQErkZtOtQQ_pK0OT1Y9',{auth:{persistSession:true,autoRefreshToken:false,detectSessionInUrl:false}});
const el=(tag,cls,content)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(content!==undefined)n.textContent=content;return n};
let epoch=0,loaded=false,busy=false;
const landing=slug==='investigacion-viva';
function showCards(root,games){
 const grid=el('div','iv-games-grid');
 for(const game of games){
  const card=el('article','iv-game-card');
  card.append(el('small','iv-game-kind',game.genre+(game.priority==='alta'?' · PRIORIDAD ALTA':'')),el('h4','',game.title),el('strong','','De qué trata'),el('p','',game.synopsis),el('strong','','Por qué jugarlo'),el('p','',game.why));
  const a=el('a','iv-game-link','Buscar el juego ↗');
  a.href='https://store.steampowered.com/search/?term='+encodeURIComponent(game.title);a.target='_blank';a.rel='noopener noreferrer';
  card.append(a);grid.append(card);
 }
 root.append(grid);
}
function render(root,groups){
 const heading=el('div','iv-games-heading');
 heading.append(el('span','iv-game-kind','INVESTIGACIÓN VIVA · REFERENCIAS INTERACTIVAS'),el('h2','','Videojuegos recomendados'),el('p','','Una biblioteca complementaria de juegos por afinidad temática, histórica o estética. No son fuentes documentales ni cuentan como lecturas.'));
 root.replaceChildren(heading);
 if(!groups.length){root.append(el('p','','Todavía no hay recomendaciones específicas.'));return}
 if(landing){
  for(const g of groups){
   const details=el('details','iv-games-group');details.id='juegos-'+g.project_key;
   const sum=el('summary','',g.title+' · '+g.games.length+' juegos');details.append(sum);showCards(details,g.games);root.append(details);
  }
  if(location.hash.startsWith('#juegos-')){const group=document.getElementById(location.hash.slice(1));if(group){group.open=true;group.scrollIntoView();}}
 }else showCards(root,groups[0].games);
}
async function load(){
 if(!main||main.hidden||loaded||busy)return;
 busy=true;const token=++epoch;
 const root=el('section','iv-games shell');root.id='videojuegos';root.append(el('p','','Cargando recomendaciones…'));
 main.append(root);
 try{
  const auth=await client.auth.getUser();
  if(token!==epoch||main.hidden)return;
  if(auth.error||!auth.data.user)throw Error('Sesión no disponible');
  const {data,error}=await client.from('iv_dossiers').select('catalog').eq('slug','investigacion-viva').maybeSingle();
  if(token!==epoch||main.hidden)return;
  if(error||!data)throw Error('No se pudo recuperar el archivo');
  const groups=(Array.isArray(data.catalog)?data.catalog:[]).filter(g=>g.kind==='game-recommendations'&&Array.isArray(g.games));
  render(root,landing?groups:groups.filter(g=>g.project_key===slug));loaded=true;
  const nav=document.querySelector('header nav');
  if(nav&&!nav.querySelector('[data-iv-games]')){const a=el('a','','Videojuegos');a.href='#videojuegos';a.dataset.ivGames='true';nav.append(a);}
 }catch(e){if(token===epoch&&!main.hidden){root.replaceChildren(el('p','','No se pudieron recuperar los videojuegos recomendados.'));const retry=el('button','','Reintentar');retry.type='button';retry.addEventListener('click',()=>{root.remove();load()});root.append(retry);}}
 finally{if(token===epoch)busy=false;}
}
function clear(){++epoch;loaded=false;busy=false;document.getElementById('videojuegos')?.remove();document.querySelector('[data-iv-games]')?.remove();}
if(main){new MutationObserver(()=>{if(main.hidden)clear();else load()}).observe(main,{attributes:true,attributeFilter:['hidden']});load();}
window.addEventListener('hashchange',()=>{if(!landing)return;const g=document.getElementById(location.hash.slice(1));if(g?.classList.contains('iv-games-group')){g.open=true;g.scrollIntoView();}});
