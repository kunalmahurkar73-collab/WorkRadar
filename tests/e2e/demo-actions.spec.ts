import { test,expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
const captures='local-audits/step5a7-visual-review/captures';
const shot=async(page:import('@playwright/test').Page,name:string)=>{mkdirSync(captures,{recursive:true});await page.screenshot({path:`${captures}/${name}.png`,fullPage:true,caret:'initial'});};

test('inspector opens at the heading with reachable Close and restores focus',async({page})=>{
  await page.goto('/work-items/DEMO-402');await expect(page.getByRole('heading',{name:'Work Item Details'})).toBeVisible();
  const trigger=page.getByRole('button',{name:'Inspect evidence'});await trigger.press('Enter');
  const dialog=page.getByRole('dialog',{name:'Evidence Inspector for DEMO-402'});await expect(dialog).toBeVisible();
  expect(await dialog.evaluate(el=>el.scrollTop)).toBe(0);
  await shot(page,'inspector-initial-1440-light');
  await expect(dialog.getByRole('heading',{name:'Evidence Inspector for DEMO-402'})).toBeVisible();
  await expect(dialog.getByRole('button',{name:'Close'})).toBeVisible();
  await page.keyboard.press('Escape');await expect(trigger).toBeFocused();
});

test('local action presentation fits eight widths and both themes',async({page})=>{
  for(const width of [320,360,390,430,768,1024,1280,1440]){
    await page.setViewportSize({width,height:900});await page.goto('/work-items/DEMO-398');await expect(page.getByRole('button',{name:'Mark Done'})).toBeEnabled();
    for(const theme of ['light','dark']){if(theme==='dark')await page.getByRole('button',{name:'Switch to dark theme'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme',theme);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${width} ${theme}`).toBe(true);await shot(page,`actions-${width}-${theme}`);}
  }
  await page.setViewportSize({width:390,height:900});await page.goto('/work-items/DEMO-398');await page.getByRole('button',{name:'Assign Owner'}).press('Enter');await expect(page.getByRole('dialog',{name:'Assign Owner'})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await shot(page,'assign-dialog-390-light');
  await page.keyboard.press('Escape');await expect(page.getByRole('button',{name:'Assign Owner'})).toBeFocused();
});

test('shared local Done persists, excludes feed, and targeted Undo restores it',async({page})=>{
  const outside:string[]=[];const writes:string[]=[];page.on('request',request=>{if(!request.url().startsWith('http://127.0.0.1:3000/'))outside.push(request.url());if(request.method()!=='GET')writes.push(`${request.method()} ${request.url()}`);});
  await page.goto('/work-items/DEMO-402');await expect(page.getByRole('heading',{name:'Work Item Details'})).toBeVisible();
  await page.getByRole('button',{name:'Mark Done'}).click();await page.getByRole('dialog',{name:'Mark Done'}).getByRole('button',{name:'Confirm local action'}).click();
  await expect(page.getByText('Local Done: yes')).toBeVisible();await expect(page.getByText('Upstream detailed lifecycle status: unknown.')).toBeVisible();
  await shot(page,'done-local-1440-light');
  await page.reload();await expect(page.getByText('Local Done: yes')).toBeVisible();
  await page.getByRole('link',{name:'Back to Priority Feed'}).click();await page.waitForURL('**/priority');await expect(page.locator('[data-work-id="DEMO-402"]')).toHaveCount(0);
  await page.goto('/work-items/DEMO-402');await page.getByRole('button',{name:'Undo last action on this item'}).click();await expect(page.getByText('Local Done: no')).toBeVisible();
  await page.goto('/priority');await expect(page.locator('[data-work-id="DEMO-402"]')).toHaveCount(1);
  expect(outside).toEqual([]);expect(writes).toEqual([]);
});

test('Assign changes effective owner across fictional views without changing fixture',async({page})=>{
  await page.goto('/work-items/DEMO-402');await expect(page.getByRole('heading',{name:'Work Item Details'})).toBeVisible();
  await page.getByRole('button',{name:'Assign Owner'}).press('Enter');await page.getByRole('dialog',{name:'Assign Owner'}).getByLabel('Fictional delivery owner').selectOption('Maya Patel');await page.getByRole('dialog',{name:'Assign Owner'}).getByRole('button',{name:'Confirm local action'}).click();
  await expect(page.locator('.detail-facts').getByText('Maya Patel')).toBeVisible();
  await shot(page,'assigned-owner-1440-light');
  await page.getByLabel('Demo view').selectOption('Maya Patel');await expect(page.getByRole('heading',{name:'Work Item Details'})).toBeVisible();
  await page.getByLabel('Demo view').selectOption('Kenji Sato');await expect(page.getByRole('heading',{name:'Work item unavailable'})).toBeVisible();
});

test('personal snooze affects only one actor while Critical attention remains',async({page})=>{
  await page.goto('/work-items/DEMO-402');await expect(page.getByRole('heading',{name:'Work Item Details'})).toBeVisible();
  await page.getByRole('button',{name:'Snooze for 1 hour'}).click();await page.getByRole('dialog',{name:'Personal Snooze'}).getByRole('button',{name:'Confirm local action'}).click();
  await page.goto('/priority');await expect(page.locator('[data-work-id="DEMO-402"]')).toHaveCount(0);
  await expect(page.getByRole('region',{name:'Critical escalation remains visible'}).getByRole('link',{name:/DEMO-402/})).toBeVisible();await shot(page,'snoozed-critical-feed-1440-light');
  await page.goto('/');await expect(page.getByRole('region',{name:'Priority overview'}).getByText('01')).toBeVisible();await expect(page.getByRole('region',{name:'Critical escalation remains visible'}).getByRole('link',{name:/DEMO-402/})).toBeVisible();await shot(page,'snoozed-critical-dashboard-1440-light');
  await page.goto('/priority');await page.getByLabel('Demo view').selectOption('Kenji Sato');await expect(page.locator('[data-work-id="DEMO-402"]')).toHaveCount(1);
});

test('same-profile tabs synchronize and separate browser profiles isolate actions',async({browser})=>{
  const context=await browser.newContext();const first=await context.newPage();const second=await context.newPage();
  await first.goto('/work-items/DEMO-398');await second.goto('/work-items/DEMO-398');await expect(first.getByRole('heading',{name:'Work Item Details'})).toBeVisible();await expect(second.getByRole('heading',{name:'Work Item Details'})).toBeVisible();
  await first.getByRole('button',{name:'Mark Done'}).click();await first.getByRole('dialog',{name:'Mark Done'}).getByRole('button',{name:'Confirm local action'}).click();
  await expect(second.getByText('Local Done: yes')).toBeVisible();
  const isolated=await browser.newContext();const other=await isolated.newPage();await other.goto('/work-items/DEMO-398');await expect(other.getByText('Local Done: no')).toBeVisible();
  await context.close();await isolated.close();
});

test('Reset Demo invalidates shared overlays and stale Undo in another tab',async({browser})=>{
  const context=await browser.newContext();const first=await context.newPage();const second=await context.newPage();
  await first.goto('/work-items/DEMO-398');await second.goto('/work-items/DEMO-398');await expect(first.getByRole('heading',{name:'Work Item Details'})).toBeVisible();await expect(second.getByRole('heading',{name:'Work Item Details'})).toBeVisible();
  await first.getByRole('button',{name:'Mark Done'}).click();await first.getByRole('dialog',{name:'Mark Done'}).getByRole('button',{name:'Confirm local action'}).click();await expect(second.getByText('Local Done: yes')).toBeVisible();
  await second.getByRole('button',{name:'Reset Demo'}).click();await expect(first.getByText('Local Done: no')).toBeVisible();await expect(first.getByRole('button',{name:'Undo last action on this item'})).toHaveCount(0);
  await context.close();
});

test('24-hour inactivity expires local overlays on reload',async({page})=>{
  await page.goto('/work-items/DEMO-398');await expect(page.getByRole('heading',{name:'Work Item Details'})).toBeVisible();
  await page.getByRole('button',{name:'Mark Done'}).click();await page.getByRole('dialog',{name:'Mark Done'}).getByRole('button',{name:'Confirm local action'}).click();await expect(page.getByText('Local Done: yes')).toBeVisible();
  await page.evaluate(async()=>{const namespace=localStorage.getItem('workradar-r1-namespace')!;await new Promise<void>((resolve,reject)=>{const request=indexedDB.open('workradar-r1-demo-actions');request.onsuccess=()=>{const db=request.result;const tx=db.transaction('states','readwrite');const store=tx.objectStore('states');const get=store.get(namespace);get.onsuccess=()=>{store.put({...get.result,lastActivity:Date.now()-25*60*60*1000},namespace);};tx.oncomplete=()=>{db.close();resolve();};tx.onerror=()=>reject(tx.error);};request.onerror=()=>reject(request.error);});});
  await page.reload();await expect(page.getByText('Local Done: no')).toBeVisible();await expect(page.getByRole('button',{name:'Undo last action on this item'})).toHaveCount(0);
});

test('competing tabs do not silently double-commit one Done action',async({browser})=>{
  const context=await browser.newContext();const first=await context.newPage();const second=await context.newPage();
  await first.goto('/work-items/DEMO-398');await second.goto('/work-items/DEMO-398');await expect(first.getByRole('button',{name:'Mark Done'})).toBeEnabled();await expect(second.getByRole('button',{name:'Mark Done'})).toBeEnabled();
  await first.getByRole('button',{name:'Mark Done'}).click();await second.getByRole('button',{name:'Mark Done'}).click();
  await Promise.all([first.getByRole('dialog',{name:'Mark Done'}).getByRole('button',{name:'Confirm local action'}).click(),second.getByRole('dialog',{name:'Mark Done'}).getByRole('button',{name:'Confirm local action'}).click()]);
  await expect(first.getByText('Local Done: yes')).toBeVisible();await expect(second.getByText('Local Done: yes')).toBeVisible();
  const persisted=await first.evaluate(async()=>{const namespace=localStorage.getItem('workradar-r1-namespace')!;return await new Promise<{revision:number;history:{kind:string}[]}>((resolve,reject)=>{const request=indexedDB.open('workradar-r1-demo-actions');request.onsuccess=()=>{const db=request.result;const tx=db.transaction('states','readonly');const get=tx.objectStore('states').get(namespace);get.onsuccess=()=>resolve(get.result);get.onerror=()=>reject(get.error);tx.oncomplete=()=>db.close();};request.onerror=()=>reject(request.error);});});
  expect(persisted.revision).toBe(1);expect(persisted.history.filter(row=>row.kind==='done')).toHaveLength(1);await context.close();
});

test('form opened before Reset Demo cannot submit into the new epoch',async({browser})=>{
  const context=await browser.newContext();const first=await context.newPage();const second=await context.newPage();
  await first.goto('/work-items/DEMO-398');await second.goto('/work-items/DEMO-398');await expect(first.getByRole('button',{name:'Mark Done'})).toBeEnabled();await expect(second.getByRole('button',{name:'Reset Demo'})).toBeEnabled();
  await first.getByRole('button',{name:'Mark Done'}).click();await second.getByRole('button',{name:'Reset Demo'}).click();
  await first.getByRole('dialog',{name:'Mark Done'}).getByRole('button',{name:'Confirm local action'}).click();await expect(first.getByText(/Action unavailable: STALE/)).toBeVisible();await expect(first.getByText('Local Done: no')).toBeVisible();
  await context.close();
});
