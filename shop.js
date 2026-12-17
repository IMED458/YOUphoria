/* Youphoria boutique interactions. Prices and availability are confirmed by the boutique. */
(() => {
  'use strict';

  const I = {
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M20.7 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.7-8.5a5.5 5.5 0 0 0 0-7.8Z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 12h14"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 7h14l1 14H4L5 7Z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2Z"/></svg>'
  };
  const messages = {
    ka: {
      close:'დახურვა', view:'არომატის აღმოჩენა', wishlist:'სურვილების სია', wishlistEmpty:'შეინახე არომატი, რომელიც მოგხიბლავს.', wishlistSub:'რჩეულები აქ დაგხვდება, როცა მათ დაუბრუნდები.', removeFavorite:'რჩეულებიდან წაშლა', addFavorite:'რჩეულებში შენახვა', saved:'არომატი რჩეულებში შეინახა', unsaved:'არომატი რჩეულებიდან წაიშალა', browse:'კოლექციის ნახვა', cart:'შენი კალათა', cartEmpty:'შენი ახალი არომატი გელოდება.', cartEmptySub:'აღმოაჩინე კოლექცია და შეინახე შენი არჩევანი კალათაში.', price:'ფასი მოთხოვნით', unknownTotal:'ფასი დასაზუსტებელია', quantity:'რაოდენობა', decrease:'რაოდენობის შემცირება', increase:'რაოდენობის გაზრდა', remove:'წაშლა', total:'ჯამური ღირებულება', enquiry:'მოთხოვნის მომზადება', added:'არომატი კალათაში დაემატა', addCart:'კალათაში დამატება', chooseSize:'მოცულობა', sizeNotice:'მოცულობა და ხელმისაწვდომობა ზუსტდება კონსულტანტთან.', confirmation:'ფასი, მოცულობა და ხელმისაწვდომობა დასტურდება მაღაზიასთან.', unknownSize:'მოცულობა დასაზუსტებელია', sizePending:'დაზუსტდება', notes:'არომატის ნოტები', profile:'არომატის ხასიათი', search:'იპოვე შენი არომატი', searchHint:'მოძებნე სუნამო, ბრენდი ან ნოტი', searchLabel:'სუნამოს ძიება', noResults:'ამ ძიებით არომატი ვერ მოიძებნა.', noResultsSub:'სცადე სხვა სახელი ან დაათვალიერე მთელი კოლექცია.', clear:'გასუფთავება', results:'არომატი', suggestions:'აღმოაჩინე კოლექცია', enquiryTitle:'შენი არჩევანი, მზად გასაზიარებლად', enquirySub:'შეამოწმე შენი არჩევანი და გახსენი მოთხოვნა WhatsApp-ში. Youphoria დაგიდასტურებს ფასებს, ხელმისაწვდომობასა და მიწოდების პირობებს.', copy:'სიის კოპირება', copied:'სია დაკოპირებულია', copyFail:'კოპირება ვერ მოხერხდა. მონიშნე და დააკოპირე სია ქვემოთ.', whatsapp:'შეკვეთის დაზუსტება WhatsApp-ში', notSent:'მოთხოვნა ავტომატურად არ იგზავნება. გადახდა არ შესრულებულა.', enquiryIntro:'გამარჯობა, Youphoria! მაინტერესებს შემდეგი არომატები:', enquiryOutro:'გთხოვთ, დამიდასტუროთ ხელმისაწვდომი მოცულობები, ფასები და მიწოდების პირობები.', quiz:'შენი არომატის პოვნა', quizEyebrow:'SCENT DISCOVERY', quizIntro:'სამი კითხვა. შენი სურნელის ახალი ისტორია.', quizStep:'კითხვა', quizOf:'/', quizBack:'წინა კითხვა', quizResultTitle:'შენი სურნელოვანი განწყობა', quizResultSub:'შენი პასუხების მიხედვით, ეს არომატული ოჯახი ყველაზე ახლოსაა შენს არჩევანთან.', quizRestart:'თავიდან დაწყება', quizDiscover:'ამ კოლექციის ნახვა', quizMatch:'შენთვის შერჩეული', product:'არომატი', favoriteCount:'რჩეული', cartCount:'კალათაში', floral:'ყვავილოვანი', woody:'ხისებრი', amber:'ამბრისებრი', fresh:'ცოცხალი და გრილი', all:'ყველა', question1:'რომელი გარემო გიზიდავს?', question2:'როგორ გინდა დაგამახსოვრდნენ?', question3:'როდის ატარებ შენს საყვარელ არომატს?', garden:'ვარდების ბაღი', forest:'მშვიდი ტყე', evening:'საღამოს თბილი შუქი', coast:'ზღვის სუფთა ჰაერი', soft:'ნაზად და რომანტიკულად', distinct:'თავდაჯერებულად და გამორჩეულად', magnetic:'მისტიკურად და მიმზიდველად', effortless:'თავისუფლად და ბუნებრივად', daily:'ყოველდღე, მსუბუქად', special:'განსაკუთრებულ საღამოებზე', signature:'ყოველთვის — ჩემი ხელწერაა', unexpected:'როცა განწყობის შეცვლა მინდა', floralDesc:'ნაზი ფურცლები, ელეგანტური ბუკეტი და რბილი სილუეტი.', woodyDesc:'ხის სიღრმე, მშვიდი ელეგანტურობა და გამორჩეული ხასიათი.', amberDesc:'თბილი, მდიდარი შთაბეჭდილება და მომხიბვლელი სიღრმე.', freshDesc:'სუფთა, მსუბუქი და ნათელი არომატები თავისუფალი განწყობისთვის.'
    },
    en: {
      close:'Close', view:'Discover fragrance', wishlist:'Your wishlist', wishlistEmpty:'Keep the scents that stay with you.', wishlistSub:'Your favourites will be here whenever you return.', removeFavorite:'Remove from wishlist', addFavorite:'Save to wishlist', saved:'Fragrance saved to your wishlist', unsaved:'Fragrance removed from your wishlist', browse:'Explore the collection', cart:'Your selection', cartEmpty:'Your next signature is waiting.', cartEmptySub:'Explore the collection and add your favourite fragrances.', price:'Price on request', unknownTotal:'To be confirmed', quantity:'Quantity', decrease:'Decrease quantity', increase:'Increase quantity', remove:'Remove', total:'Total', enquiry:'Prepare an enquiry', added:'Fragrance added to your selection', addCart:'Add to selection', chooseSize:'Size', sizeNotice:'Size and availability are confirmed by the boutique.', confirmation:'Prices, sizes and availability are confirmed with the boutique.', unknownSize:'Size to be confirmed', sizePending:'To be confirmed', notes:'Fragrance notes', profile:'Olfactive character', search:'Find your fragrance', searchHint:'Search a fragrance, house or note', searchLabel:'Search fragrances', noResults:'No fragrance matches your search.', noResultsSub:'Try another name or explore the entire collection.', clear:'Clear', results:'fragrances', suggestions:'Explore the collection', enquiryTitle:'Your selection, ready to share', enquirySub:'Review your selection and open your enquiry in WhatsApp. Youphoria will confirm prices, availability and delivery details.', copy:'Copy selection', copied:'Selection copied', copyFail:'Copy was unavailable. Select and copy the list below.', whatsapp:'Confirm your selection on WhatsApp', notSent:'Your enquiry is not sent automatically. No payment has been taken.', enquiryIntro:'Hello Youphoria! I am interested in the following fragrances:', enquiryOutro:'Please confirm available sizes, prices and delivery details.', quiz:'Find your scent', quizEyebrow:'SCENT DISCOVERY', quizIntro:'Three questions. A new chapter in your scent story.', quizStep:'Question', quizOf:'of', quizBack:'Previous question', quizResultTitle:'Your olfactive mood', quizResultSub:'Based on your answers, this fragrance family feels closest to your personal style.', quizRestart:'Start again', quizDiscover:'Explore this collection', quizMatch:'Selected for you', product:'Fragrance', favoriteCount:'favourites', cartCount:'in your selection', floral:'Floral', woody:'Woody', amber:'Amber', fresh:'Fresh', all:'All', question1:'Where do you feel most yourself?', question2:'How would you like to be remembered?', question3:'When do you wear your favourite scent?', garden:'In a rose garden', forest:'In a quiet forest', evening:'In the warmth of evening', coast:'In the fresh coastal air', soft:'Soft and romantic', distinct:'Confident and distinctive', magnetic:'Mysterious and magnetic', effortless:'Natural and effortless', daily:'Every day, lightly', special:'For special evenings', signature:'Always — it is my signature', unexpected:'Whenever I want a new mood', floralDesc:'Delicate petals, elegant bouquets and a soft, graceful silhouette.', woodyDesc:'The depth of woods, quiet elegance and a distinctive character.', amberDesc:'A warm, rich impression with magnetic depth.', freshDesc:'Clean, bright and airy fragrances for a free-spirited mood.'
    }
  };
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  let lang = document.documentElement.lang === 'en' ? 'en' : 'ka';
  let category = 'all';
  let query = '';
  let sort = 'featured';
  let active = null;
  let restoreFocus = null;
  let toastTimer;
  let overlayRoot;
  let lockedScrollY = 0;
  let renderVersion = 0;
  const storageKey = 'youphoria.selection.v1';
  const state = { favorites: [], cart: [] };
  const t = key => messages[lang][key] || key;
  const products = () => Array.isArray(window.YOUPHORIA_PRODUCTS) ? window.YOUPHORIA_PRODUCTS : [];
  const productById = id => products().find(p => String(p.id) === String(id));
  const translated = value => value && typeof value === 'object' && !Array.isArray(value) ? (value[lang] || value.en || value.ka || '') : String(value || '');
  const familyLabel = family => messages[lang][family] || translated(family);
  const productFamily = p => translated(p.scentFamily) || familyLabel(p.family);
  const normalize = text => String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase();

  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }
  function icon(name) {
    const element = node('span', 'shop-icon');
    element.innerHTML = I[name] || I.sparkle;
    return element;
  }
  function button(text, className, callback, iconName) {
    const element = node('button', className || 'shop-btn', text);
    element.type = 'button';
    if (iconName) element.prepend(icon(iconName));
    if (callback) element.addEventListener('click', callback);
    return element;
  }
  function iconButton(name, label, className, callback) {
    const element = button('', className, callback, name);
    element.setAttribute('aria-label', label);
    element.title = label;
    return element;
  }
  function image(p, className = 'product-image') {
    const element = node('img', className);
    element.src = p.image || 'assets/fragrance-placeholder.svg';
    element.alt = `${p.brand} ${p.name}`;
    element.loading = 'lazy';
    element.decoding = 'async';
    element.addEventListener('error', () => element.classList.add('image-unavailable'), { once:true });
    return element;
  }
  function safeLoad() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (!saved || typeof saved !== 'object') return;
      if (Array.isArray(saved.favorites)) state.favorites = [...new Set(saved.favorites.filter(v => typeof v === 'string'))];
      if (Array.isArray(saved.cart)) state.cart = saved.cart.filter(v => v && typeof v.id === 'string' && Number.isFinite(v.qty) && v.qty > 0).map(v => ({id:v.id,size:Number(v.size)||0,qty:Math.min(99,Math.max(1,Math.floor(v.qty)))}));
    } catch (_) { /* A private browser may not allow storage. */ }
  }
  function persist() {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch (_) { /* State remains usable for this visit. */ }
    updateCounts();
  }
  function updateCounts() {
    const cartCount = state.cart.filter(item => productById(item.id)).reduce((sum, item) => sum + item.qty, 0);
    const favoriteCount = state.favorites.filter(id => productById(id)).length;
    $$('[data-cart-count]').forEach(el => {el.textContent = String(cartCount); el.setAttribute('aria-label', `${cartCount} ${t('cartCount')}`);});
    $$('[data-wishlist-count]').forEach(el => {el.textContent = String(favoriteCount); el.setAttribute('aria-label', `${favoriteCount} ${t('favoriteCount')}`);});
  }
  function toast(message) {
    let element = $('#shop-toast');
    if (!element) {
      element = node('div', 'shop-toast');
      element.id = 'shop-toast';
      element.setAttribute('role','status');
      element.setAttribute('aria-live','polite');
      document.body.append(element);
    }
    clearTimeout(toastTimer);
    element.textContent = message;
    element.classList.add('is-visible');
    toastTimer = setTimeout(() => element.classList.remove('is-visible'), 2800);
  }
  function toggleFavorite(id) {
    const exists = state.favorites.includes(id);
    state.favorites = exists ? state.favorites.filter(f => f !== id) : [...state.favorites,id];
    persist();
    $$('.favorite-button').forEach(btn => {
      if (btn.dataset.productId !== id) return;
      const selected = state.favorites.includes(id);
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-pressed',String(selected));
      btn.setAttribute('aria-label', t(selected ? 'removeFavorite' : 'addFavorite'));
      btn.title = t(selected ? 'removeFavorite' : 'addFavorite');
    });
    toast(t(exists ? 'unsaved' : 'saved'));
    if (active?.type === 'wishlist') openWishlist(false);
  }
  function favoriteButton(p) {
    const selected = state.favorites.includes(p.id);
    const btn = iconButton('heart', t(selected ? 'removeFavorite' : 'addFavorite'), `favorite-button${selected?' is-active':''}`, event => {event.stopPropagation();toggleFavorite(p.id);});
    btn.dataset.productId = p.id;
    btn.setAttribute('aria-pressed',String(selected));
    return btn;
  }
  function productCard(p, compact = false) {
    const card = node('article', `product-card${compact?' product-card-compact':''}`);
    card.dataset.productId = p.id;
    card.dataset.family = p.family || '';
    const visual = node('div','product-visual');
    const open = button('', 'product-image-button', () => openProduct(p.id));
    open.setAttribute('aria-label', `${t('view')}: ${p.name}`);
    open.append(image(p));
    visual.append(open, favoriteButton(p));
    if (p.tag || p.badge) visual.append(node('span','product-tag',translated(p.tag || p.badge)));
    const quick = iconButton('plus', `${t('view')}: ${p.name}`, 'quick-add', () => openProduct(p.id));
    visual.append(quick);
    const info = node('div','product-info');
    info.append(node('p','product-brand',p.brand));
    const title = node('h3','product-title');
    title.append(button(p.name,'product-title-button',() => openProduct(p.id)));
    info.append(title, node('p','product-family',productFamily(p)));
    const bottom = node('div','product-bottom');
    bottom.append(node('span','product-price',t('price')),node('span','product-size',p.sizes?.length ? `${p.sizes[0]} ml` : t('unknownSize')));
    info.append(bottom);
    card.append(visual,info);
    return card;
  }
  function matches(p, searchQuery) {
    const haystack = [p.name,p.brand,p.family,productFamily(p),translated(p.description),...(p.tags||[]).map(translated),...(p.notes||[]).map(translated)].join(' ');
    return normalize(haystack).includes(normalize(searchQuery.trim()));
  }
  function filteredProducts(searchQuery = query, family = category) {
    let list = products().filter(p => (family === 'all' || p.family === family || (p.families||[]).includes(family)) && matches(p,searchQuery));
    if (sort === 'name' || sort === 'az' || sort === 'name-asc') list.sort((a,b) => a.name.localeCompare(b.name));
    if (sort === 'brand') list.sort((a,b) => a.brand.localeCompare(b.brand));
    return list;
  }
  function renderCatalogue() {
    const grid = $('#product-grid');
    if (!grid) return;
    const list = filteredProducts();
    grid.replaceChildren(...list.map(p => productCard(p)));
    if (category === 'all' && !query.trim() && list.length === 5 && list.length === products().length) {
      const finder = node('article','finder-card');
      const monogram = node('span','finder-monogram','Y');
      monogram.setAttribute('aria-hidden','true');
      finder.append(
        monogram,
        node('p','eyebrow','THE SCENT FINDER'),
        node('h3','finder-title',lang === 'ka' ? 'შენი სურნელი ჯერ კიდევ გელოდება.' : 'Your scent is waiting.'),
        node('p','finder-description',lang === 'ka' ? '3 კითხვა. შენი ახალი ფავორიტი.' : '3 questions. Your next favourite.'),
        button(t('quiz'),'shop-btn finder-button',() => openQuiz(true))
      );
      grid.append(finder);
    }
    if (!list.length) grid.append(emptyState('search',t('noResults'),t('noResultsSub'),() => {category='all';query='';const input=$('#catalog-search');if(input)input.value='';renderCatalogue();},t('clear')));
    const count = $('#result-count');
    if (count) {count.textContent = `${list.length} ${t('results')}`;count.setAttribute('aria-live','polite');}
    $$('[data-category]').forEach(btn => {const selected=btn.dataset.category===category;btn.classList.toggle('is-active',selected);btn.classList.toggle('active',selected);btn.setAttribute('aria-pressed',String(selected));});
    updateCounts();
    window.dispatchEvent(new CustomEvent('cataloguerendered',{detail:{count:list.length}}));
  }
  function openCatalog(family = 'all') {
    closeOverlay();
    category = family;
    query = '';
    const input=$('#catalog-search');if(input)input.value='';
    renderCatalogue();
    const section = $('#collection') || $('#catalogue') || $('#catalog') || $('#product-grid');
    section?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  }

  function closeOverlay() {
    if (!active) return;
    active = null;
    renderVersion++;
    overlayRoot?.replaceChildren();
    document.body.classList.remove('shop-modal-open');
    document.body.style.removeProperty('overflow');
    $$('[data-shop-inert]').forEach(el => {el.inert=false;el.removeAttribute('data-shop-inert');});
    if (restoreFocus?.isConnected) restoreFocus.focus({preventScroll:true});
    restoreFocus = null;
  }
  function createPanel(type,title,eyebrow,className = '',rememberFocus = true) {
    if (!active && rememberFocus) restoreFocus = document.activeElement;
    active = {type};
    renderVersion++;
    const thisVersion = renderVersion;
    overlayRoot.replaceChildren();
    const overlay = node('div','shop-overlay is-open');
    const backdrop = node('div','shop-backdrop');
    backdrop.setAttribute('aria-hidden','true');
    backdrop.addEventListener('click',closeOverlay);
    const panel = node('section',`shop-panel ${className}`);
    panel.setAttribute('role','dialog');
    panel.setAttribute('aria-modal','true');
    panel.setAttribute('aria-label',title);
    panel.tabIndex = -1;
    const header = node('div','panel-header');
    const headings = node('div','panel-heading');
    if (eyebrow) headings.append(node('p','panel-eyebrow',eyebrow));
    headings.append(node('h2','panel-title',title));
    const close = iconButton('close',t('close'),'panel-close',closeOverlay);
    header.append(headings,close);
    const body=node('div','panel-body');
    panel.append(header,body);
    overlay.append(backdrop,panel);
    overlayRoot.append(overlay);
    document.body.classList.add('shop-modal-open');
    document.body.style.overflow='hidden';
    [...document.body.children].forEach(el => {
      if (el === overlayRoot || el.id === 'shop-toast' || el.tagName === 'SCRIPT' || el.tagName === 'STYLE' || el.inert) return;
      el.inert=true;el.setAttribute('data-shop-inert','');
    });
    requestAnimationFrame(() => {if(active && thisVersion===renderVersion) (panel.querySelector('[autofocus]')||close).focus({preventScroll:true});});
    return {panel,body,header};
  }
  function emptyState(iconName,title,description,callback,cta) {
    const empty=node('div','empty-state');
    empty.append(icon(iconName),node('h3','empty-title',title),node('p','empty-description',description));
    if(callback)empty.append(button(cta||t('browse'),'shop-btn primary',callback));
    return empty;
  }
  function quantityControl(value,onChange,options = {}) {
    const control=node('div','quantity-control');
    control.setAttribute('role','group');
    control.setAttribute('aria-label',t('quantity'));
    const number=node('span','quantity-value',String(value));
    number.setAttribute('aria-live','polite');
    const minus=iconButton('minus',t('decrease'),'quantity-button',() => {if(value>1){value--;number.textContent=String(value);minus.disabled=value<=1;plus.disabled=value>=99;onChange(value);}});
    const plus=iconButton('plus',t('increase'),'quantity-button',() => {if(value<99){value++;number.textContent=String(value);minus.disabled=false;plus.disabled=value>=99;onChange(value);}});
    minus.disabled=value<=1;plus.disabled=value>=99;
    control.append(minus,number,plus);
    return control;
  }
  function addToCart(p,size,qty) {
    const line=state.cart.find(item => item.id===p.id && item.size===size);
    if(line)line.qty=Math.min(99,line.qty+qty);
    else state.cart.push({id:p.id,size,qty});
    persist();
    toast(t('added'));
  }
  function openProduct(id) {
    const p=productById(id);if(!p)return;
    const {body,panel}=createPanel('product',p.name,p.brand,'product-panel');
    active.id=id;
    const layout=node('div','product-detail-layout');
    const visual=node('div','product-detail-image');
    visual.append(image(p),favoriteButton(p));
    const info=node('div','product-detail-info');
    info.append(node('p','product-detail-family',productFamily(p)),node('p','product-description',translated(p.description)));
    if(p.notes?.length){const noteTitle=node('h3','detail-label',t('notes'));const notes=node('div','product-notes');p.notes.forEach(note=>notes.append(node('span','note-chip',translated(note))));info.append(noteTitle,notes);}
    let selectedSize=Number(p.sizes?.[0])||0;
    let selectedQty=1;
    if(p.sizes?.length){
      info.append(node('h3','detail-label',t('chooseSize')));
      const sizes=node('div','size-options');sizes.setAttribute('role','group');sizes.setAttribute('aria-label',t('chooseSize'));
      p.sizes.forEach(size=>{const sizeButton=button(`${size} ml`,'size-option'+(Number(size)===selectedSize?' is-active':''),()=>{selectedSize=Number(size);$$('.size-option',sizes).forEach(b=>{const selected=Number(b.dataset.size)===selectedSize;b.classList.toggle('is-active',selected);b.setAttribute('aria-pressed',String(selected));});});sizeButton.dataset.size=size;sizeButton.setAttribute('aria-pressed',String(Number(size)===selectedSize));sizes.append(sizeButton);});
      info.append(sizes);
    } else {
      info.append(node('h3','detail-label',t('chooseSize')),node('p','size-pending',t('sizePending')));
    }
    info.append(node('p','size-note',t('sizeNotice')));
    const purchase=node('div','product-purchase');
    purchase.append(quantityControl(selectedQty,value=>{selectedQty=value;}),button(t('addCart'),'shop-btn primary',()=>{addToCart(p,selectedSize,selectedQty);openCart(false);},'bag'));
    info.append(node('p','detail-price',t('price')),purchase,node('p','shop-note',t('confirmation')));
    if (p.shopSource) {
      const sourceLink = node('a','product-source-link',lang === 'ka' ? 'პროდუქტი Youphoria-ს გვერდზე' : 'View at Youphoria');
      sourceLink.href = p.shopSource;
      sourceLink.target = '_blank';
      sourceLink.rel = 'noopener noreferrer';
      info.append(sourceLink);
    }
    layout.append(visual,info);body.append(layout);
  }
  function cartLine(item) {
    const p=productById(item.id);if(!p)return null;
    const line=node('article','cart-line');
    const thumb=button('','cart-thumb',()=>openProduct(p.id));thumb.setAttribute('aria-label',p.name);thumb.append(image(p));
    const info=node('div','cart-line-info');
    info.append(node('p','product-brand',p.brand),button(p.name,'cart-line-name',()=>openProduct(p.id)),node('p','cart-line-meta',`${item.size?item.size+' ml':t('unknownSize')} · ${t('price')}`));
    const actions=node('div','cart-line-actions');
    actions.append(quantityControl(item.qty,qty=>{item.qty=qty;persist();}),button(t('remove'),'cart-remove',()=>{state.cart=state.cart.filter(i=>i!==item);persist();openCart(false);}));
    info.append(actions);line.append(thumb,info);return line;
  }
  function openCart(rememberFocus = true) {
    const {body,panel}=createPanel('cart',t('cart'),'THE SELECTION','shop-drawer cart-panel',rememberFocus);
    const items=state.cart.filter(item=>productById(item.id));
    if(!items.length){body.append(emptyState('bag',t('cartEmpty'),t('cartEmptySub'),()=>openCatalog(),t('browse')));return;}
    const list=node('div','cart-lines');items.forEach(item=>list.append(cartLine(item)));body.append(list);
    const footer=node('div','panel-footer');
    const summary=node('div','cart-summary');summary.append(node('span','cart-total-label',t('total')),node('strong','cart-total',t('unknownTotal')));
    footer.append(summary,button(t('enquiry'),'shop-btn primary',openEnquiry),node('p','shop-note',t('confirmation')));
    panel.append(footer);
  }
  function openWishlist(rememberFocus = true) {
    const {body}=createPanel('wishlist',t('wishlist'),'THE FAVOURITES','shop-drawer wishlist-panel',rememberFocus);
    const list=state.favorites.map(productById).filter(Boolean);
    if(!list.length){body.append(emptyState('heart',t('wishlistEmpty'),t('wishlistSub'),()=>openCatalog(),t('browse')));return;}
    const grid=node('div','wishlist-grid');list.forEach(p=>grid.append(productCard(p,true)));body.append(grid);
  }
  function openSearch() {
    const {body}=createPanel('search',t('search'),'THE DISCOVERY','shop-drawer search-panel');
    const wrap=node('div','search-field');const input=node('input','shop-input');input.type='search';input.placeholder = window.matchMedia('(max-width: 440px)').matches
      ? (lang === 'en' ? 'Search fragrances' : 'მოძებნე სუნამო') : t('searchHint');input.setAttribute('aria-label',t('searchLabel'));input.autocomplete='off';input.setAttribute('autofocus','');wrap.append(icon('search'),input);
    const caption=node('p','search-caption',t('suggestions'));
    const result=node('div','search-results');result.setAttribute('aria-live','polite');result.setAttribute('aria-atomic','false');
    function update(){const found=products().filter(p=>matches(p,input.value));caption.textContent=input.value?`${found.length} ${t('results')}`:t('suggestions');result.replaceChildren();if(!found.length){result.append(emptyState('search',t('noResults'),t('noResultsSub')));return;}found.forEach(p=>{const row=button('','search-result',()=>openProduct(p.id));row.append(image(p,'search-result-image'));const info=node('span','search-result-info');info.append(node('span','product-brand',p.brand),node('span','search-result-name product-title',p.name),node('span','search-result-family',productFamily(p)));row.append(info);result.append(row);});}
    input.addEventListener('input',update);body.append(wrap,caption,result);update();
  }
  function enquiryText() {
    const lines=state.cart.filter(item=>productById(item.id)).map(item=>{const p=productById(item.id);return `• ${p.brand} — ${p.name} / ${item.size?item.size+' ml':t('unknownSize')} × ${item.qty}`;});
    return `${t('enquiryIntro')}\n\n${lines.join('\n')}\n\n${t('enquiryOutro')}`;
  }
  function openEnquiry() {
    if(!state.cart.some(item=>productById(item.id))){openCart();return;}
    const {body}=createPanel('enquiry',t('enquiryTitle'),'YOUR PERSONAL EDIT','shop-drawer enquiry-panel');
    body.append(node('p','enquiry-description',t('enquirySub')));
    const text=node('textarea','enquiry-text');text.value=enquiryText();text.readOnly=true;text.rows=10;text.setAttribute('aria-label',t('enquiry'));body.append(text);
    const status=node('p','enquiry-status');status.setAttribute('role','status');
    const copy=button(t('copy'),'shop-btn primary',async()=>{
      let success=false;
      try{await navigator.clipboard.writeText(text.value);success=true;}catch(_){text.focus();text.select();try{success=document.execCommand('copy');}catch(_){success=false;}}
      status.textContent=t(success?'copied':'copyFail');if(success){copy.textContent=t('copied');toast(t('copied'));}
    });
    const link=node('a','shop-btn secondary',t('whatsapp'));link.href='https://wa.me/995574132206?text='+encodeURIComponent(text.value);link.target='_blank';link.rel='noopener noreferrer';
    const actions=node('div','enquiry-actions');actions.append(copy,link);body.append(actions,status,node('p','shop-note',t('notSent')));
  }

  const quizQuestions=[
    {key:'question1',options:[{key:'garden',family:'floral'},{key:'forest',family:'woody'},{key:'evening',family:'amber'},{key:'coast',family:'fresh'}]},
    {key:'question2',options:[{key:'soft',family:'floral'},{key:'distinct',family:'woody'},{key:'magnetic',family:'amber'},{key:'effortless',family:'fresh'}]},
    {key:'question3',options:[{key:'daily',family:'fresh'},{key:'special',family:'amber'},{key:'signature',family:'woody'},{key:'unexpected',family:'floral'}]}
  ];
  let quizAnswers=[];
  function openQuiz(reset = true) {if(reset)quizAnswers=[];renderQuiz();}
  function renderQuiz() {
    const {body}=createPanel('quiz',t('quiz'),t('quizEyebrow'),'quiz-panel');
    if(quizAnswers.length>=quizQuestions.length){renderQuizResults(body);return;}
    const step=quizAnswers.length;const q=quizQuestions[step];
    body.append(node('p','quiz-intro',t('quizIntro')));
    const progress=node('div','quiz-progress');progress.setAttribute('aria-label',`${t('quizStep')} ${step+1} ${t('quizOf')} 3`);
    for(let n=0;n<3;n++){const dot=node('span',`quiz-progress-segment${n<=step?' is-active':''}`);progress.append(dot);}body.append(progress);
    body.append(node('p','quiz-step',`${t('quizStep')} ${step+1} ${t('quizOf')} 3`),node('h3','quiz-question',t(q.key)));
    const choices=node('div','quiz-options');
    q.options.forEach(option=>{const choice=button(t(option.key),`quiz-option quiz-option-${option.family}`,()=>{quizAnswers.push(option.family);renderQuiz();},'sparkle');choices.append(choice);});
    body.append(choices);
    if(step>0)body.append(button(t('quizBack'),'quiz-back',()=>{quizAnswers.pop();renderQuiz();}));
  }
  function renderQuizResults(body) {
    const score={floral:0,woody:0,amber:0,fresh:0};quizAnswers.forEach((family,index)=>{score[family]+=index===0?1.1:1;});
    const family=Object.keys(score).sort((a,b)=>score[b]-score[a])[0];
    body.append(node('p','quiz-result-overline',t('quizResultTitle')),node('h3','quiz-result-family',familyLabel(family)),node('p','quiz-result-description',t(family+'Desc')),node('p','quiz-result-sub',t('quizResultSub')));
    const matches=products().filter(p=>p.family===family||(p.families||[]).includes(family)).slice(0,2);
    const result=node('div','quiz-results');matches.forEach(p=>result.append(productCard(p,true)));body.append(result);
    const actions=node('div','quiz-actions');actions.append(button(t('quizDiscover'),'shop-btn primary',()=>openCatalog(family)),button(t('quizRestart'),'shop-btn secondary',()=>openQuiz(true)));body.append(actions,node('p','shop-note',t('confirmation')));
  }
  function setLanguage(next) {
    if(next!=='ka'&&next!=='en')return;
    if(next===lang)return;
    lang=next;renderCatalogue();
    if(active){const current={...active};if(current.type==='product')openProduct(current.id);else if(current.type==='cart')openCart(false);else if(current.type==='wishlist')openWishlist(false);else if(current.type==='search')openSearch();else if(current.type==='quiz')renderQuiz();else if(current.type==='enquiry')openEnquiry();}
  }
  function handleKeys(event) {
    if(!active)return;
    if(event.key==='Escape'){event.preventDefault();closeOverlay();return;}
    if(event.key!=='Tab')return;
    const panel=$('.shop-panel',overlayRoot);if(!panel)return;
    const focusable=$$('button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex="0"]',panel).filter(el=>el.getClientRects().length);
    if(!focusable.length){event.preventDefault();panel.focus();return;}
    const first=focusable[0],last=focusable[focusable.length-1];
    if(event.shiftKey&&(document.activeElement===first||!panel.contains(document.activeElement))){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&(document.activeElement===last||!panel.contains(document.activeElement))){event.preventDefault();first.focus();}
  }
  function init() {
    lang = document.documentElement.lang === 'en' ? 'en' : 'ka';
    overlayRoot=$('#overlay-root');if(!overlayRoot){overlayRoot=node('div');overlayRoot.id='overlay-root';document.body.append(overlayRoot);}
    safeLoad();renderCatalogue();
    document.addEventListener('click',event=>{
      const action=event.target.closest('[data-action]');
      if(action){const value=action.dataset.action;const handlers={search:openSearch,wishlist:openWishlist,cart:openCart,catalog:()=>openCatalog(),quiz:()=>openQuiz(true)};if(handlers[value]){event.preventDefault();handlers[value]();return;}}
      const filter=event.target.closest('[data-category]');if(filter){event.preventDefault();category=filter.dataset.category||'all';renderCatalogue();}
      const product=event.target.closest('[data-open-product]');if(product){event.preventDefault();openProduct(product.dataset.openProduct);}
    });
    $('#catalog-search')?.addEventListener('input',event=>{query=event.target.value;renderCatalogue();});
    $('#sort-select')?.addEventListener('change',event=>{sort=event.target.value;renderCatalogue();});
    document.addEventListener('keydown',handleKeys);
    window.addEventListener('languagechange',event=>setLanguage(event.detail?.lang||event.detail));
    window.addEventListener('productsready',renderCatalogue);
    window.YouphoriaStore={setLanguage,openCatalog,openSearch,openWishlist,openCart,openProduct,openQuiz,close:closeOverlay,refresh:renderCatalogue};
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
