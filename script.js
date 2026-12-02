const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.classList.toggle('active',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle.classList.remove('active');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Abrir menu')}));
document.querySelector('#year').textContent=new Date().getFullYear();

// Expansão acessível da história da Vick Cakes.
const storyButton=document.querySelector('.story-toggle');
const storyExtra=document.querySelector('#story-extra');
if(storyButton&&storyExtra){
  storyButton.addEventListener('click',()=>{
    const expanded=storyButton.getAttribute('aria-expanded')==='true';
    storyButton.setAttribute('aria-expanded',String(!expanded));
    storyExtra.classList.toggle('is-open',!expanded);
    storyExtra.setAttribute('aria-hidden',String(expanded));
    storyExtra.inert=expanded;
    storyButton.innerHTML=expanded?'Ler mais <span aria-hidden="true">↓</span>':'Ler menos <span aria-hidden="true">↑</span>';
  });
}
// Atualize este número para o WhatsApp da confeitaria (somente números, com código do país).
const whatsappNumber='5511950482056';document.querySelector('.contact-btn').href=`https://wa.me/${whatsappNumber}`;
if(window.gsap&&window.ScrollTrigger&&!matchMedia('(prefers-reduced-motion: reduce)').matches){gsap.registerPlugin(ScrollTrigger);gsap.from('.hero-copy>*',{opacity:0,y:24,duration:.8,stagger:.12,ease:'power2.out'});gsap.from('.hero-art',{opacity:0,scale:.94,duration:1,ease:'power2.out'});gsap.utils.toArray('.product,.step,.intro-mark,.intro .eyebrow,.intro h2,.story-title,.story-copy>p,.story-toggle').forEach(el=>gsap.from(el,{opacity:0,y:24,duration:.7,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));gsap.from('.banner-inner',{opacity:0,y:30,duration:.8,scrollTrigger:{trigger:'.banner',start:'top 80%',once:true}})}


// Visualização ampliada das fotos do cardápio (usa a mesma imagem, sem editar ou recortar).
const photoViewer=document.querySelector('.photo-viewer');
const photoViewerImage=photoViewer?.querySelector('.photo-viewer-image');
const photoViewerClose=photoViewer?.querySelector('.photo-viewer-close');
let lastFocusedProductImage=null;
if(photoViewer&&photoViewerImage&&photoViewerClose){
  document.querySelectorAll('.product img').forEach(image=>{
    image.tabIndex=0;
    image.setAttribute('role','button');
    image.setAttribute('aria-label',`${image.alt}. Clique para ampliar a foto`);
    image.addEventListener('click',()=>openProductPhoto(image));
    image.addEventListener('keydown',event=>{
      if(event.key==='Enter'||event.key===' '){event.preventDefault();openProductPhoto(image);}
    });
  });
  function openProductPhoto(image){
    lastFocusedProductImage=image;
    photoViewerImage.src=image.currentSrc||image.src;
    photoViewerImage.alt=image.alt;
    photoViewer.showModal();
    photoViewerClose.focus();
  }
  function closeProductPhoto(){if(photoViewer.open)photoViewer.close();}
  photoViewerClose.addEventListener('click',closeProductPhoto);
  photoViewer.addEventListener('click',event=>{
    if(event.target===photoViewer)closeProductPhoto();
  });
  photoViewer.addEventListener('close',()=>{
    photoViewerImage.removeAttribute('src');
    lastFocusedProductImage?.focus();
  });
}
