const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const assert = require('node:assert/strict');
(async () => {
 const server = spawn('python3',['-m','http.server','8765','--bind','127.0.0.1'],{stdio:'ignore'});
 let browser;
 try {
  const base='http://127.0.0.1:8765';
  for(let i=0;i<50;i++){try{if((await fetch(base)).ok)break;}catch{} await new Promise(r=>setTimeout(r,200));}
  browser=await chromium.launch(); fs.mkdirSync('homepage-previews',{recursive:true});
  const failures=[];
  for(const lang of ['en','pt','fr','es']) for(const width of [360,768,1440]) for(const colorScheme of ['light','dark']){
   const page=await browser.newPage({viewport:{width,height:900},colorScheme});
   const key=lang+'-'+width+'-'+colorScheme; const errors=[];
   page.on('pageerror',e=>errors.push(e.message)); page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
   try {
    const response=await page.goto(base+'/zelunvo/'+(lang==='en'?'':lang+'/'));
    assert(response.ok()); await page.evaluate(()=>document.fonts.ready);
    await page.screenshot({path:'homepage-previews/'+key+'.png',fullPage:true});
    assert.equal(await page.locator('h1').count(),1);
    assert(await page.locator('nav .brandmark img').evaluate(i=>i.naturalWidth>=512),'Low resolution navigation logo');
    assert(await page.locator('footer .brandmark img').evaluate(i=>i.naturalWidth>=512),'Low resolution footer logo');
    const mobile=page.locator('.mobile-nav');
    assert.equal(await mobile.isVisible(),width<=750);
    if(width<=750){
      await mobile.locator('summary').click();
      assert(await mobile.locator('a').first().isVisible());
      assert.equal(await mobile.locator('a').count(),4);
      await mobile.locator('summary').click();
    }else{assert(await page.locator('.primary-links').isVisible());}
    const demo=await page.locator('.hero-cta').first().getAttribute('href');
    assert.equal(demo,'/zelunvo/demo/'+lang+'/');
    assert((await page.request.get(base+demo)).ok());
    assert.equal(await page.locator('nav [aria-current=page]').count(),1);
    assert.equal(await page.locator('footer .footer-group').count(),3);
    assert.equal(await page.locator('a[href^="mailto:"]').count(),0);
    assert.equal(await page.locator('html').getAttribute('lang'),lang==='pt'?'pt-PT':lang);
    for(const selector of ['.privacy-visual','.finance-preview','.closing-cta','.hero-cta'])assert(await page.locator(selector).first().isVisible(),selector);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow');
    assert(await page.evaluate(()=>Array.from(document.images).every(i=>i.complete&&i.naturalWidth>0)),'Broken image');
    assert.equal(errors.length,0,errors.join('; '));
   }catch(e){failures.push(key+': '+e.message);}finally{await page.close();}
  }
  assert.equal(failures.length,0,failures.join('\n')); console.log('24 homepage configurations verified');

  // Pronuvix corporate homepage: real screenshots and keyboard checks.
  const productUrl='https://zelunvo.com/';
  for(const width of [320,768,1440]) for(const colorScheme of ['light','dark']) for(const forcedColors of ['none','active']){
    const page=await browser.newPage({viewport:{width,height:900},colorScheme,forcedColors});
    const key='pronuvix-'+width+'-'+colorScheme+'-'+forcedColors;
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)errors.push(r.status()+' '+r.url());});
    try{
      assert((await page.goto(base+'/')).ok());
      await page.evaluate(()=>document.fonts.ready);
      assert.equal(await page.locator('h1').count(),1);
      assert.equal(await page.locator('h1').innerText(),'Pronuvix');
      assert.equal(await page.locator('main').count(),1);
      assert.equal(await page.locator('html').getAttribute('lang'),'en');
      const cta=page.getByRole('link',{name:'Discover Zelunvo',exact:true});
      assert.equal(await cta.count(),1);
      assert(await cta.isVisible());
      assert.equal(await cta.getAttribute('href'),productUrl);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow');
      const rect=await cta.boundingBox();
      assert(rect&&rect.height>=44&&rect.width>=44&&rect.x>=0&&rect.x+rect.width<=width+1,'Primary action size or clipping');
      await page.screenshot({path:'homepage-previews/'+key+'.png',fullPage:true});
      for(const path of [productUrl,'/zelunvo/privacy/en/','/zelunvo/support/']){
        await page.keyboard.press('Tab');
        const focus=await page.evaluate(()=>{const a=document.activeElement,s=getComputedStyle(a);return {href:a.getAttribute('href'),style:s.outlineStyle,width:parseFloat(s.outlineWidth),visible:a.getBoundingClientRect().width>0};});
        assert.equal(focus.href,path,'Unexpected keyboard focus order');
        assert(focus.visible&&focus.style!=='none'&&focus.width>=2,'Missing keyboard focus outline');
        if(path.startsWith('/'))assert((await page.request.get(base+path)).ok(),'Broken destination '+path);
      }
      assert.equal(errors.length,0,errors.join('; '));
    }catch(e){failures.push(key+': '+e.message);}finally{await page.close();}
  }
  assert.equal(failures.length,0,failures.join('\n'));
  console.log('12 Pronuvix homepage configurations verified');

  // Secondary pages: reuse the same local server and Chromium installation.
  // Localized support is delivered by a separate PR. Once any locale exists,
  // require all four and test links back to localized help, guide and privacy.
  const langs=['en','pt','fr','es'];
  const sections=['demo','download','faq','features','guide','learn','news','privacy','security'];
  const supportLocales=langs.filter(lang=>fs.existsSync('zelunvo/support/'+lang+'/index.html'));
  if(supportLocales.length){
   assert.equal(supportLocales.length,langs.length,'Incomplete localized support');
   sections.push('support');
  }
  let secondaryCount=0;
  for(const section of sections) for(const lang of langs)
   for(const width of [360,1440]) for(const colorScheme of ['light','dark']){
    const page=await browser.newPage({viewport:{width,height:900},colorScheme});
    const key=section+'-'+lang+'-'+width+'-'+colorScheme;
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)errors.push(r.status()+' '+r.url());});
    try{
     const path='/zelunvo/'+section+'/'+lang+'/';
     const response=await page.goto(base+path);
     assert(response.ok(),'Page request failed');
     await page.evaluate(()=>document.fonts.ready);
     assert.equal(await page.locator('html').getAttribute('lang'),lang==='pt'?'pt-PT':lang);
     assert.equal(await page.locator('h1').count(),1,'Expected one H1');
     assert.equal(await page.locator('main').count(),1,'Expected one main landmark');
     assert(await page.locator('h1').isVisible(),'H1 not visible');
     assert(await page.locator('main').isVisible(),'Main content not visible');
     assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow');
     assert(await page.evaluate(()=>Array.from(document.images).every(i=>i.complete&&i.naturalWidth>0)),'Broken image');
     assert(await page.evaluate(()=>Array.from(document.images).every(i=>i.hasAttribute('alt'))),'Missing image alt attribute');
     const links=await page.locator('a[href]').evaluateAll(nodes=>nodes.map(a=>({href:a.getAttribute('href'),name:(a.textContent||'').trim()||a.getAttribute('aria-label')||a.querySelector('img')?.getAttribute('alt')||''})));
     assert(links.every(a=>a.name.trim().length>0),'Empty link label');
     for(const other of langs){
      assert(links.some(a=>new URL(a.href,base+path).pathname==='/zelunvo/'+section+'/'+other+'/'),'Missing language link '+other);
     }
     if(section==='support'){
      for(const target of ['faq','guide','download','privacy']){
       assert(links.some(a=>new URL(a.href,base+path).pathname==='/zelunvo/'+target+'/'+lang+'/'),'Missing localized support link '+target);
      }
     }
     if(section==='download'&&supportLocales.length){
      assert(links.some(a=>new URL(a.href,base+path).pathname==='/zelunvo/support/'+lang+'/'),'Download support link not localized');
     }
     await page.keyboard.press('Tab');
     assert(await page.evaluate(()=>{const a=document.activeElement;return !!a&&a!==document.body&&a!==document.documentElement&&a.getBoundingClientRect().width>0&&a.getBoundingClientRect().height>0;}),'No visible first keyboard focus target');
     // Keep representative visual artifacts without duplicating every desktop theme.
     if(['download','guide','faq','security','support'].includes(section)&&
        (width===360||colorScheme==='light')){
      await page.screenshot({path:'homepage-previews/'+key+'.png',fullPage:true});
     }
     assert.equal(errors.length,0,errors.join('; '));
     secondaryCount++;
    }catch(e){failures.push(key+': '+e.message);}finally{await page.close();}
   }
  assert.equal(failures.length,0,failures.join('\n'));
  console.log(secondaryCount+' secondary-page configurations verified; localized support: '+(supportLocales.length?'tested':'not present on this branch'));

 }finally{if(browser)await browser.close();server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
