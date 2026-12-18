import { test,expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
const root='local-audits/step5a5-visual-review';
const screenshot=async(page:import('@playwright/test').Page,name:string,fullPage=true)=>{mkdirSync(`${root}/implementation`,{recursive:true});await page.screenshot({path:`${root}/implementation/${name}.png`,fullPage,caret:'initial'});};
test('manager dashboard shows calibrated counts, historical chronology and simulated AI briefing',async({page})=>{
  const external:string[]=[],errors:string[]=[],hydration:string[]=[];page.on('request',request=>{if(!request.url().startsWith('http://127.0.0.1:3000/'))external.push(request.url());});page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(/hydration|didn't match/i.test(message.text()))hydration.push(message.text());});
  await page.goto('/');await expect(page.getByRole('heading',{name:'Hi, Jordan.'})).toBeVisible();
  await expect(page.getByText('16 December 2026 · 09:00 PST')).toBeVisible();
  await expect(page.getByRole('region',{name:'Priority overview'}).locator('.metric-card').nth(0).locator('strong')).toHaveText('04');
  await expect(page.getByRole('region',{name:'Priority overview'}).locator('.metric-card').nth(1).locator('strong')).toHaveText('01');
  await expect(page.getByRole('region',{name:'Priority overview'}).locator('.metric-card').nth(2).locator('strong')).toHaveText('02');
  await expect(page.getByRole('heading',{name:'Simulated AI briefing'})).toBeVisible();
  await expect(page.getByText('Simulated provider')).toBeVisible();await expect(page.getByText('No AI model was called.')).toBeVisible();await expect(page.getByRole('list',{name:'Simulated briefing items'}).getByRole('link').first()).toContainText('DEMO-402');
  await expect(page.getByRole('region',{name:'Focus Today'}).locator('[data-work-id]')).toHaveCount(4);
  await expect(page.getByRole('region',{name:'Focus Today'}).locator('[data-work-id]').first()).toHaveAttribute('data-work-id','DEMO-402');
  await expect(page.getByRole('heading',{name:'Later activity — after the 09:00 snapshot'})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Snapshot evidence — available by 09:00 PST'}).locator('..').getByText('CONF-391')).toHaveCount(0);
  await screenshot(page,'dashboard-1440-light');expect(external).toEqual([]);expect(errors).toEqual([]);expect(hydration).toEqual([]);
});
test('feed presents calibrated order, overlapping categories, filters and empty result',async({page})=>{
  await page.goto('/priority');await expect(page.getByRole('heading',{name:'Ranked Priority Workspace'})).toBeVisible();
  await expect(page.locator('[data-work-id]')).toHaveCount(6);
  expect(await page.locator('[data-work-id]').evaluateAll(elements=>elements.map(element=>element.getAttribute('data-work-id')))).toEqual(['DEMO-402','DEMO-398','DEMO-374','DEMO-391','DEMO-385','DEMO-360']);
  await expect(page.locator('.cat-critical')).toContainText('1 confirmed');await expect(page.locator('.cat-critical')).toContainText('+2 additional possible');
  for(const category of ['high','medium','low'])await expect(page.locator(`.cat-${category}`)).toContainText('+5 additional possible');
  await expect(page.locator('[data-work-id="DEMO-402"] .priority-score')).not.toContainText(/\d+–\d+/);
  await expect(page.locator('[data-work-id="DEMO-398"] .priority-score')).toContainText('19–94');
  await expect(page.getByText('Illustrative score')).toHaveCount(0);
  await page.getByRole('button',{name:'Critical',exact:true}).click();await expect(page.locator('[data-work-id]')).toHaveCount(3);await screenshot(page,'feed-critical-filter');
  await page.getByLabel('Owner').selectOption('Marcus Chen');await page.getByLabel('Synthetic source').selectOption('Confluence');await expect(page.getByRole('heading',{name:'No priorities match these filters'})).toBeVisible();await screenshot(page,'feed-empty-filter');
  await page.getByRole('button',{name:'Clear filters'}).click();await expect(page.locator('[data-work-id]')).toHaveCount(6);await screenshot(page,'feed-1440-light');
});
test('demo view remains scoped across navigation and theme switches',async({page})=>{
  await page.goto('/');await page.getByLabel('Demo view').selectOption('Maya Patel');await expect(page.getByRole('heading',{name:'Hi, Maya.'})).toBeVisible();
  await expect(page.getByRole('region',{name:'Focus Today'}).locator('[data-work-id]')).toHaveCount(1);
  await expect(page.getByRole('region',{name:'Focus Today'}).locator('[data-work-id]').first()).toHaveAttribute('data-work-id','DEMO-360');
  await expect(page.getByText('DEMO-402')).toHaveCount(0);
  await expect(page.getByText('Presentation-only demonstration. Not authentication or enterprise authorization.')).toBeVisible();
  await page.getByRole('link',{name:'Priority Feed'}).first().click();await expect(page.getByLabel('Demo view')).toHaveValue('Maya Patel');await expect(page.locator('[data-work-id]')).toHaveCount(1);
  await page.getByRole('button',{name:'Switch to dark theme'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');await screenshot(page,'feed-contributor-dark');
});
test('each contributor view shows only its own canonical work and linked activity',async({page})=>{
  const expected:Record<string,string>={'Kenji Sato':'DEMO-402','Marcus Chen':'DEMO-398','Sara Al-Mansoor':'DEMO-391','Elena Rostova':'DEMO-385','Devon Brooks':'DEMO-374','Maya Patel':'DEMO-360'};
  await page.goto('/');
  for(const [actor,id] of Object.entries(expected)){
    await page.getByLabel('Demo view').selectOption(actor);
    await expect(page.getByRole('region',{name:'Focus Today'}).locator('[data-work-id]')).toHaveCount(1);
    await expect(page.getByRole('region',{name:'Focus Today'}).locator('[data-work-id]')).toHaveAttribute('data-work-id',id);
    await page.getByRole('link',{name:'Priority Feed'}).first().click();
    await expect(page.locator('[data-work-id]')).toHaveCount(1);
    await expect(page.locator('[data-work-id]')).toHaveAttribute('data-work-id',id);
    await page.getByRole('link',{name:'Dashboard'}).first().click();
  }
});
test('controlled loading, empty and error states are distinct in development',async({page})=>{
  await page.goto('/?reviewState=loading');await expect(page.getByRole('heading',{name:'Loading synthetic presentation'})).toBeVisible();await screenshot(page,'dashboard-loading');
  await page.goto('/?reviewState=empty');await expect(page.getByRole('heading',{name:'No work in this demo view'})).toBeVisible();await expect(page.getByText('DEMO-402')).toHaveCount(0);await expect(page.getByText('No confirmed blockers in this demo view.')).toBeVisible();await screenshot(page,'dashboard-empty');
  await page.goto('/?reviewState=error');await expect(page.getByRole('heading',{name:'Demo presentation unavailable'})).toBeVisible();await screenshot(page,'dashboard-error');
  await page.goto('/priority?reviewState=loading');await expect(page.getByRole('heading',{name:'Loading priorities'})).toBeVisible();await screenshot(page,'feed-loading');
  await page.goto('/priority?reviewState=empty');await expect(page.getByRole('heading',{name:'No work in this demo view'})).toBeVisible();await screenshot(page,'feed-empty');
  await page.goto('/priority?reviewState=error');await expect(page.getByRole('heading',{name:'Priority feed unavailable'})).toBeVisible();await screenshot(page,'feed-error');
});
test('snapshot and later evidence are separately labeled and scoped',async({page})=>{
  await page.goto('/');
  await expect(page.getByRole('heading',{name:'Snapshot evidence — available by 09:00 PST'})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Later activity — after the 09:00 snapshot'})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Snapshot evidence — available by 09:00 PST'}).locator('..').getByText('CONF-391')).toHaveCount(0);
  await expect(page.getByRole('heading',{name:'Later activity — after the 09:00 snapshot'}).locator('..').getByText('CONF-391')).toBeVisible();
  await page.getByLabel('Demo view').selectOption('Maya Patel');
  await expect(page.getByText('CONF-391')).toHaveCount(0);
  await expect(page.getByText('DEMO-402')).toHaveCount(0);
  await page.getByRole('link',{name:'Priority Feed'}).first().click();
  await expect(page.getByText('CONF-391')).toHaveCount(0);
  await expect(page.getByText('DEMO-402')).toHaveCount(0);
});
test('integrated advisory label remains readable in both themes',async({page})=>{
  await page.goto('/');
  for(const theme of ['light','dark']){
    if(theme==='dark')await page.getByRole('button',{name:'Switch to dark theme'}).click();
    const label=page.locator('.briefing-panel .eyebrow');
    await expect(label).toBeVisible();
    const colors=await label.evaluate(element=>({foreground:getComputedStyle(element).color,card:getComputedStyle(element.closest('.card')!).backgroundColor,panel:getComputedStyle(element.closest('.briefing-panel')!).backgroundColor}));
    expect(colors.foreground).toBe('rgb(255, 255, 255)');
    expect(colors.card).toBe('rgba(0, 0, 0, 0)');
    expect(colors.panel).toBe('rgb(82, 0, 181)');
  }
});
test.setTimeout(180000);test('eight approved widths, themes, text growth and keyboard focus',async({page})=>{
  const hydration:string[]=[];page.on('console',message=>{if(/hydration|didn't match/i.test(message.text()))hydration.push(message.text());});
  for(const width of [320,360,390,430,768,1024,1280,1440]) {
    await page.setViewportSize({width,height:900});
    for(const route of ['/', '/priority']) {
      await page.goto(route);
      await expect(page.getByRole('heading',{name:route==='/'?'Hi, Jordan.':'Ranked Priority Workspace'})).toBeVisible();
      for(const theme of ['light','dark'] as const) {
        if(theme==='dark')await page.getByRole('button',{name:'Switch to dark theme'}).click();
        await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${width} ${route} ${theme} overflow`).toBe(true);
        await screenshot(page,`${route==='/'?'dashboard':'feed'}-${width}-${theme}`);
      }
    }
  }
  await page.setViewportSize({width:390,height:900});await page.goto('/');await expect(page.getByRole('heading',{name:'Hi, Jordan.'})).toBeVisible();await page.addStyleTag({content:'html { font-size: 200% !important; }'});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await screenshot(page,'dashboard-390-text200');
  await page.evaluate(()=>{(document.activeElement as HTMLElement|null)?.blur();window.scrollTo(0,0);});await page.keyboard.press('Tab');await expect(page.getByRole('link',{name:'Skip to content'})).toBeFocused();
  expect(hydration).toEqual([]);
});

test('entrance motion runs by default and is disabled under reduced motion',async({browser})=>{
  const animated=await browser.newContext();const a=await animated.newPage();
  await a.goto('/');await expect(a.getByRole('heading',{name:'Hi, Jordan.'})).toBeVisible();
  expect(await a.locator('.metric-card').first().evaluate(el=>getComputedStyle(el).animationName)).toBe('popEnter');
  await animated.close();
  const calm=await browser.newContext({reducedMotion:'reduce'});const c=await calm.newPage();
  await c.goto('/');await expect(c.getByRole('heading',{name:'Hi, Jordan.'})).toBeVisible();
  expect(await c.locator('.metric-card').first().evaluate(el=>getComputedStyle(el).animationName)).toBe('none');
  await calm.close();
});
