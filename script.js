
fetch('portfolio.json').then(response=>{if(!response.ok)throw new Error('Could not load portfolio content');return response.json()}).then(data=>{
const $ = s => document.querySelector(s);
$('#intro').textContent=data.intro; $('#hero-photo').src=data.hero_image||''; document.querySelector('.props-image').style.backgroundImage=`url('${data.props_image||''}')`; document.querySelector('.scenic-image').style.backgroundImage=`url('${data.scenic_image||''}')`; $('#about-copy').textContent=data.intro; $('#education').textContent=data.education; $('#contact-location').textContent=data.location; $('#year').textContent=new Date().getFullYear(); $('#email-link').textContent=data.email; $('#email-link').href='mailto:'+data.email;
data.skills.forEach(({group,items})=>{const row=document.createElement('div');row.className='skill-group';const b=document.createElement('b');b.textContent=group;const s=document.createElement('span');s.textContent=items.join(' · ');row.append(b,s);$('#skills').append(row)});
let active='all';
function photosFor(p,category){
 if(category==='props')return p.props_images?.length?p.props_images:(p.images||[]);
 if(category==='scenic')return p.scenic_images?.length?p.scenic_images:(p.images||[]);
 return [...(p.props_images||[]),...(p.scenic_images||[]),...((p.props_images?.length||p.scenic_images?.length)?[]:(p.images||[]))];
}
function render(){
 const grid=$('#project-grid');grid.innerHTML='';
 data.productions.filter(p=>active==='all'||p.roles.includes(active)).forEach(p=>{
  const card=document.createElement('article');card.className='project-card';
  const image=document.createElement('div');image.className='project-image';
  const cardPhotos=active==='all'?photosFor(p,'all'):photosFor(p,active);
  if(cardPhotos.length){const img=document.createElement('img');img.src=cardPhotos[0];img.alt=p.title+' production photo';image.append(img)}
  else{const shape=document.createElement('div');shape.className='abstract';const hint=document.createElement('span');hint.className='placeholder-label';hint.textContent='ADD PRODUCTION PHOTOGRAPH';image.append(shape,hint)}
  const meta=document.createElement('div');meta.className='project-meta';const roles=document.createElement('span');roles.textContent=p.roles.map(r=>r==='props'?'PROPERTIES':'SCENIC ART').join(' + ');const year=document.createElement('span');year.textContent=p.year;meta.append(roles,year);
  const title=document.createElement('h3');title.textContent=p.title;const credit=document.createElement('div');credit.className='project-credit';credit.textContent=p.credit;card.append(image,meta,title,credit);card.onclick=()=>openProject(p);grid.append(card)
 })
}
function openProject(p){
 const box=$('#dialog-content');box.innerHTML='';const body=document.createElement('div');body.className='dialog-body';const meta=document.createElement('div');meta.className='dialog-details';meta.textContent=p.year+' · '+p.venue;const title=document.createElement('h2');title.textContent=p.title;const credit=document.createElement('p');credit.textContent=p.credit;const desc=document.createElement('p');desc.textContent=p.description;const director=document.createElement('p');director.textContent=p.director;
 const gallery=document.createElement('div');gallery.className='dialog-gallery';const selectedPhotos=active==='props'?photosFor(p,'props'):active==='scenic'?photosFor(p,'scenic'):photosFor(p,'all');
 if(selectedPhotos.length)selectedPhotos.forEach(src=>{const img=document.createElement('img');img.src=src;img.alt=p.title+' portfolio photograph';gallery.append(img)});
 else for(let i=0;i<2;i++){const empty=document.createElement('div');empty.className='empty-photo';empty.textContent='PRODUCTION PHOTO';gallery.append(empty)}
 const hint=document.createElement('div');hint.className='dialog-hint';hint.textContent='Choose Properties photographs and Scenic Art photographs separately in the Portfolio content editor.';body.append(meta,title,credit,desc,director,gallery,hint);box.append(body);$('#project-dialog').showModal()
}
function renderMisc(items,target){
 const grid=$(target);(items||[]).forEach(project=>{const card=document.createElement('article');card.className='misc-card';if(project.images?.length){const gallery=document.createElement('div');gallery.className='misc-photos';project.images.forEach(src=>{const img=document.createElement('img');img.src=src;img.alt=project.title+' photograph';gallery.append(img)});card.append(gallery)}const h=document.createElement('h3');h.textContent=project.title||'Untitled project';const d=document.createElement('p');d.textContent=project.description||'';card.append(h,d);grid.append(card)})
}
renderMisc(data.props_misc_projects,'#props-misc-grid');renderMisc(data.scenic_misc_projects,'#scenic-misc-grid');render();
document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');active=b.dataset.filter;render()});
document.querySelectorAll('[data-jump-filter]').forEach(a=>a.onclick=()=>{active=a.dataset.jumpFilter;document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b.dataset.filter===active));render()});
$('.dialog-close').onclick=()=>$('#project-dialog').close();$('#project-dialog').addEventListener('click',e=>{if(e.target===$('#project-dialog'))$('#project-dialog').close()});
}).catch(error=>{console.error(error);document.querySelector('#intro').textContent='Portfolio content is temporarily unavailable.';});
