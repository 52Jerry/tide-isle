export function applyBrand(content,{pageTitle}={}){
 const {brand,meta}=content;document.documentElement.dataset.theme=brand.theme;
 document.querySelectorAll('[data-brand-name]').forEach(el=>el.textContent=brand.name);
 document.querySelectorAll('[data-brand-tagline]').forEach(el=>el.textContent=brand.tagline);
 const title=document.getElementById('intro-title');if(title){title.replaceChildren();const split=brand.headline.indexOf('，');if(split>=0){title.append(document.createTextNode(brand.headline.slice(0,split+1)),document.createElement('br'));const span=document.createElement('span');span.textContent=brand.headline.slice(split+1);title.append(span);}else title.textContent=brand.headline;}
 const intro=document.querySelector('.intro-description');if(intro)intro.textContent=brand.intro;
 const brandLink=document.querySelector('.brand');if(brandLink)brandLink.setAttribute('aria-label',brand.name+' 首页');
 if(meta)document.title=(pageTitle?pageTitle+' · '+brand.name:meta.title)+(content.isDraft?' · 本机草稿':'');
}
