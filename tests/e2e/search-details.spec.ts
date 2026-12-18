import { test,expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
const folder='local-audits/step5a6-visual-review/captures';
const shot=async(page:import('@playwright/test').Page,name:string)=>{mkdirSync(folder,{recursive:true});await page.screenshot({path:`${folder}/${name}.png`,fullPage:true,caret:'initial'});};

test('search page handles scoped results, filters and no results',async({page})=>{
  const external:string[]=[],errors:string[]=[],hydration:string[]=[];
  page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:3000/'))external.push(r.url());});page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(/hydration|didn't match/i.test(m.text()))hydration.push(m.text());});
  await page.goto('/search');await expect(page.getByRole('heading',{name:'Search permitted work'})).toBeVisible();await shot(page,'search-prompt-1440-light');
  await page.getByRole('main').getByRole('textbox',{name:'Search canonical work items'}).fill('  demo-402  ');await expect(page.getByRole('status').filter({hasText:'1 permitted item found'})).toBeVisible();await expect(page.getByRole('link',{name:/Checkout API/})).toBeVisible();await shot(page,'search-match-1440-light');
  await page.getByLabel('Synthetic source').selectOption('Confluence');await expect(page.getByRole('heading',{name:'No matching work items'})).toBeVisible();await shot(page,'search-no-results-1440-light');
  await page.getByRole('button',{name:'Clear search and filters'}).click();await expect(page.getByRole('heading',{name:'Search permitted work'})).toBeVisible();
  await page.getByLabel('Demo view').selectOption('Maya Patel');await expect(page.getByLabel('Owner')).toHaveValue('');await expect(page.getByLabel('Owner').locator('option')).toHaveCount(2);
  await page.getByRole('main').getByRole('textbox',{name:'Search canonical work items'}).fill('DEMO-402');await expect(page.getByRole('heading',{name:'No matching work items'})).toBeVisible();await expect(page.getByRole('main').getByText('Kenji Sato')).toHaveCount(0);
  expect(external).toEqual([]);expect(errors).toEqual([]);expect(hydration).toEqual([]);
});

test('global palette keyboard, selection and focus restoration',async({page})=>{
  await page.goto('/');await page.getByRole('button',{name:'Open global search'}).press('Enter');await expect(page.getByRole('dialog',{name:'Global Search'})).toBeVisible();await expect(page.getByRole('dialog').getByLabel('Search canonical work items')).toBeFocused();
  await page.getByRole('dialog').getByLabel('Search canonical work items').fill('DEMO-402');await expect(page.getByRole('dialog').getByRole('button',{name:/DEMO-402/})).toBeVisible();await shot(page,'search-palette-1440-light');
  await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).toHaveCount(0);await expect(page.getByRole('button',{name:'Open global search'})).toBeFocused();
  await page.keyboard.press('Control+k');await expect(page.getByRole('dialog')).toBeVisible();await page.getByRole('dialog').getByLabel('Search canonical work items').fill('DEMO-398');await page.keyboard.press('ArrowDown');await page.keyboard.press('Enter');await expect(page).toHaveURL(/\/work-items\/DEMO-398$/);await expect(page.getByRole('heading',{name:'Work Item Details'})).toBeVisible();
});

test('details and inspector preserve scope, chronology and numberless override',async({page})=>{
  await page.goto('/work-items/DEMO-402');await expect(page.getByRole('heading',{name:'Work Item Details'})).toBeVisible();await expect(page.getByText('No numerical priority score assigned')).toBeVisible();await expect(page.getByText('unknown',{exact:true})).toBeVisible();await shot(page,'detail-override-1440-light');
  await page.getByRole('button',{name:'Inspect evidence'}).press('Enter');await expect(page.getByRole('dialog',{name:'Evidence Inspector for DEMO-402'})).toBeVisible();await expect(page.getByRole('dialog').getByText('PD-8841').first()).toBeVisible();await shot(page,'inspector-override-1440-light');await page.keyboard.press('Escape');await expect(page.getByRole('button',{name:'Inspect evidence'})).toBeFocused();
  await page.getByLabel('Demo view').selectOption('Maya Patel');await expect(page.getByRole('heading',{name:'Work item unavailable'})).toBeVisible();await expect(page.getByText('DEMO-402')).toHaveCount(0);await shot(page,'detail-denied-1440-light');
  await page.getByRole('link',{name:'Back to Priority Feed'}).click();await expect(page.locator('[data-work-id]')).toHaveCount(1);await expect(page.locator('[data-work-id]')).toHaveAttribute('data-work-id','DEMO-360');
});

test('later evidence is separate, and unknown IDs do not echo route input',async({page})=>{
  await page.goto('/work-items/DEMO-391');await page.getByRole('button',{name:'Inspect evidence'}).press('Enter');const dialog=page.getByRole('dialog');await expect(dialog.getByRole('heading',{name:'Snapshot evidence — available by 09:00 PST'}).locator('..').getByText('CONF-391')).toHaveCount(0);await expect(dialog.getByRole('heading',{name:'Later activity — excluded from historical scoring'}).locator('..').getByText('CONF-391')).toBeVisible();await shot(page,'inspector-later-1440-light');
  await page.goto('/work-items/DEMO-999');await expect(page.getByRole('heading',{name:'Work item unavailable'})).toBeVisible();await expect(page.getByText('DEMO-999')).toHaveCount(0);
});

test('search and detail remain usable in both themes and eight widths',async({page})=>{
  test.setTimeout(180000);
  for(const width of [320,360,390,430,768,1024,1280,1440])for(const route of ['/search','/work-items/DEMO-398']){
    await page.setViewportSize({width,height:900});await page.goto(route);await expect(page.getByRole('heading',{name:route==='/search'?'Global Search':'Work Item Details'})).toBeVisible();
    for(const theme of ['light','dark']){if(theme==='dark')await page.getByRole('button',{name:'Switch to dark theme'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme',theme);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${width} ${route} ${theme}`).toBe(true);await shot(page,`${route==='/search'?'search':'detail'}-${width}-${theme}`);}
  }
  await page.setViewportSize({width:390,height:900});await page.goto('/search');await page.addStyleTag({content:'html { font-size: 200% !important; }'});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await shot(page,'search-390-text200');
});

test('inspector remains scoped on actor change and fits mobile dark mode',async({page})=>{
  await page.setViewportSize({width:390,height:900});await page.goto('/work-items/DEMO-391');await page.getByRole('button',{name:'Switch to dark theme'}).click();await page.getByRole('button',{name:'Inspect evidence'}).press('Enter');
  await expect(page.getByRole('dialog',{name:'Evidence Inspector for DEMO-391'})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await shot(page,'inspector-391-390-dark');
  await page.getByLabel('Demo view').selectOption('Maya Patel');await expect(page.getByRole('dialog')).toHaveCount(0);await expect(page.getByRole('heading',{name:'Work item unavailable'})).toBeVisible();await expect(page.getByText('CONF-391')).toHaveCount(0);
});
