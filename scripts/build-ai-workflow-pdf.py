# Builds deliverables/WorkRadar_AI_Workflow.pdf from facts recorded in the repo and the Claude Code session log.
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether

PURPLE = colors.HexColor('#5200B5')
ss = getSampleStyleSheet()
H1 = ParagraphStyle('H1', parent=ss['Title'], fontName='Helvetica-Bold', fontSize=20, textColor=PURPLE, alignment=0, spaceAfter=2)
SUB = ParagraphStyle('SUB', parent=ss['Normal'], fontSize=9, textColor=colors.HexColor('#444444'), spaceAfter=8)
H2 = ParagraphStyle('H2', parent=ss['Heading2'], fontName='Helvetica-Bold', fontSize=12.5, textColor=PURPLE, spaceBefore=10, spaceAfter=4)
B = ParagraphStyle('B', parent=ss['Normal'], fontSize=9, leading=12)
SM = ParagraphStyle('SM', parent=B, fontSize=8, leading=10.2)
Q = ParagraphStyle('Q', parent=B, fontName='Helvetica-Oblique', fontSize=8.2, leading=10.4, textColor=colors.HexColor('#222222'))
BUL = ParagraphStyle('BUL', parent=B, leftIndent=10, bulletIndent=0)

def P(t, s=B): return Paragraph(t, s)
def bullets(items): return [Paragraph(i, BUL, bulletText='•') for i in items]
def table(rows, widths, head=True):
    t = Table(rows, colWidths=widths, repeatRows=1 if head else 0)
    st = [('GRID', (0,0), (-1,-1), 0.4, colors.HexColor('#bbbbbb')), ('VALIGN', (0,0), (-1,-1), 'TOP'),
          ('LEFTPADDING', (0,0), (-1,-1), 4), ('RIGHTPADDING', (0,0), (-1,-1), 4), ('TOPPADDING', (0,0), (-1,-1), 3), ('BOTTOMPADDING', (0,0), (-1,-1), 3)]
    if head: st += [('BACKGROUND', (0,0), (-1,0), PURPLE), ('TEXTCOLOR', (0,0), (-1,0), colors.white)]
    t.setStyle(TableStyle(st)); return t
def C(t, s=SM): return Paragraph(t, s)
def HC(t): return Paragraph(f'<font color="white"><b>{t}</b></font>', SM)

story = []
story += [P('WorkRadar — AI Workflow Document', H1),
          P('Kunal Mahurkar · Product Management assignment · 19 December 2026 · Prepared from the Claude Code session log and the project repository. '
            'Repository: https://github.com/kunalmahurkar73-collab/WorkRadar · Live app: https://work-radar-one.vercel.app/', SUB)]

story += [P('1. What this document covers', H2),
          P('The build and test work done in the Claude Code session that took WorkRadar from the Step 5A.8 local build to a deployed, persisted, tested demo (23 commits, 18–19 December 2026). '
            'All data in the product is fictional. <b>The AI inside the product is simulated</b> (decision D77): no language model is called at runtime. '
            'The simulated assistant and briefing are labelled "Simulated AI" on every screen where they appear.')]

story += [P('2. AI tools used', H2)]
story.append(table([
    [HC('Tool'), HC('Used for'), HC('Evidence in this document')],
    [C('Claude Code (Anthropic), Claude Sonnet 5.5'), C('Engineering in this session: code, tests, SQL migrations, documentation, live testing, defect fixing.'), C('Session log; 23 git commits; test results below.')],
    [C('ChatGPT, Google Stitch, Codex'), C('Per AGENTS.md: product planning and PRD (ChatGPT), UI/UX design (Stitch), engineering for the earlier steps (Codex).'), C('<b>Their prompt logs were not available when this document was written</b>, so no prompts from them are quoted. Add 1–2 if you want them included.')],
    [C('Playwright, axe-core, Vitest'), C('Automated test tooling (not AI) used to verify the AI-written code.'), C('Section 6.')],
], [42*mm, 82*mm, 50*mm]))

story += [P('3. Significant prompts (verbatim from the owner) and what the AI produced', H2)]
prompts = [
 ('1. Decide the AI scope', '"i accept it as we dont have the AI here so we can just fake the AI if needed" … "we dont need genuine AI add this in the md file as well update it"',
  'Fake briefing provider with strict validation contracts; decision D77 and gate-register note; dashboard "Simulated AI briefing". Kept the "Simulated" label even where later requests wanted the AI to feel real.'),
 ('2. Persistence', '"before that can we do supabase thing?" then, after approvals, "https://supabase.com/dashboard/project/… this the link can you access and create it all"',
  'Data plan, SQL migration 0001 (deny-all tables, security-definer RPCs), Supabase store adapter, setup guide. Constraint kept by the AI: only the public key; never the secret key or passwords. The owner ran the SQL and set the environment variables.'),
 ('3. Motion and a convincing assistant', '"that is good but it all looks too static … modern Genz motions … Also put some fake data in there for AI fo that people feel like AI is real and it should answer all questions related in there"',
  'Aurora background, tilt/glow cards, animated briefing border; "Ask Radar" chat that answers from the actor-scoped synthetic data with thinking dots, streaming, citations and suggested questions. Reduced-motion support throughout.'),
 ('4. User-created data', '"tell me something can i create new work item and put it in supabase ?"',
  'Explained what existed, proposed a design, then (after "yes") migration 0002, an Add-work-item form, scoring and assistant integration, decision D79. Safeguards: made-up data warning, 20-item cap, character allow-list, links rejected.'),
 ('5. Roles and data provenance', '"I want to add the roles to the mock data … even if data is coming from many sources we need to have mention where we have fetched in from … slack and jeera or email add more mock data"',
  'Job roles for the 7 personas, Slack as an eighth synthetic source, 8 more evidence notes (16 total), a "Fetched from" origin on every note, "Who is who" card, decision D80.'),
 ('6. Audit and polish', '"can you audit the shole application … apply all best UI principles and modern advanced UI tehniques" and "find the edge cases that can be imrpoved in the app … make it best app that you can"',
  'Screenshot-based audit; persona menu, score meters, avatars, charts, route transitions; clickable dashboard cards; automated WCAG 2.1 A/AA audit (axe). Edge cases fixed: punctuation-only titles, stale owner in the Add dialog, silent database failure, page-width overflow.'),
 ('7. Release testing', '"ok lets star with step 11"',
  'Feedback capture (decision D81, migration 0003), a live-site test suite on desktop, Android and iPhone profiles, a friend-test script and a live test report. The friend\'s real feedback then drove four further fixes.'),
]
rows = [[HC('Prompt theme'), HC('Owner prompt'), HC('What the AI generated')]]
for a, b, c in prompts: rows.append([C(f'<b>{a}</b>'), C(b, Q), C(c)])
story.append(table(rows, [30*mm, 62*mm, 82*mm]))

story += [P('4. What the owner decided, changed and verified', H2)]
story += bullets([
 '<b>Direction and approvals:</b> chose a simulated AI (D77), approved Supabase persistence (D78), user-added items (D79), roles/sources (D80) and feedback capture (D81); every migration was run by the owner in the Supabase SQL editor.',
 '<b>Review:</b> the owner reviewed screenshots and the live site and corrected the AI: the "Add work item" button was hidden behind a label; the people dropdown was poor; Calm radar and avatars looked static; items "created" on localhost were not in Supabase (they were saved in the browser because localhost had no Supabase settings).',
 '<b>Deployment and real-world testing:</b> redeploys on Vercel, a friend session on a real phone, and the feedback rows read from Supabase.',
 'No direct hand edits to code by the owner are recorded in the session log used for this document.'])

story += [P('5. Key trade-offs', H2)]
story += bullets([
 '<b>Simulated AI vs a real model.</b> Chosen because no model budget, benchmark or curated evaluation set existed (D56–D66 gates). Gain: zero cost, deterministic, safe. Cost: it cannot handle questions outside its rules; "Ask Radar" answers by pattern matching over synthetic data, not understanding.',
 '<b>No login, public key and RPC-only database access.</b> Simple and safe for a public synthetic demo (tables deny direct access, inputs restricted, caps and 24-hour expiry), but a browser ID is the only boundary. Not suitable for real data or enterprise use.',
 '<b>Visual ambition vs the frozen design.</b> Aurora background, tilt cards and character avatars go beyond the approved V4.1 visuals at the owner\'s request; avatars and source icons are code-drawn to avoid asset-rights problems (no vendor logos or photos).',
 '<b>Deterministic scoring kept separate from AI.</b> AI never changes rankings or records; ranges are shown when evidence is incomplete rather than inventing a number.',
 '<b>Speed vs verification.</b> Fast iteration was balanced with an automated suite; where speed won, defects appeared (Section 6).'])

story += [P('6. Evidence (actual results)', H2)]
story.append(table([
    [HC('Measure'), HC('Result')],
    [C('Local checks at final commit'), C('66 of 66 Chromium end-to-end tests pass (including WCAG 2.1 A/AA axe checks on 4 routes × 2 themes × 2 widths, chat and dialogs); 114 of 114 unit tests; lint, typecheck and architecture check clean.')],
    [C('Live release suite (10 checks)'), C('Desktop Chrome 10/10; iPhone Safari profile 10/10; Android Chrome profile 9/10 plus one intermittent failure that was a real defect (contrast), fixed and re-run 9/9 on all three profiles. Profiles are emulated devices, not physical phones.')],
    [C('Friend session'), C('One friend, six feedback rows: five rated 2/5 and one 3/5. Comments: key information required scrolling; item details needed scrolling; source icons wanted; search felt empty. Device details and task tick-list were not supplied. Re-test after the fixes is still pending.')],
    [C('Defects (7 recorded in the live test report)'), C('D-1 touch-device contrast; D-2 silent database failure; D-3 radar ripple overflow; D-4 blocked info below the fold; D-5 item details scrolling; D-6 no source icons; D-7 empty search page. All fixed; D-5 only partly (actions are still about one screen down on a 390×844 phone).')],
], [52*mm, 122*mm]))
story.append(Spacer(1, 4))
story += [P('<b>Mistakes the AI made and corrected (kept for honesty):</b>', B)]
story += bullets([
 'Early live "persistence" check could not tell browser storage from Supabase; it was later proven by reading an item back from Supabase by its browser ID.',
 'Redefined a CSS variable that broke existing transitions; reused a class name that turned chat bubbles into circles; an infinite animation made a button unclickable for the test tool; a translucent header broke the whole-page theme test; a streaming-completion bug; a low-contrast link; a radar ripple that overflowed at 768 px (initially dismissed as a flaky test, then traced to a real cause).',
 'Committed a change right after one failing test run, before re-checking it; the failure later proved to be a real intermittent overflow bug.'])

story += [P('7. Model and evaluation limitations', H2)]
story += bullets([
 'There is <b>no language model</b> in the product, so there are no model accuracy, hallucination or safety evaluation results. The pre-runtime-AI gates (independent dataset, held-out evaluation, benchmark, budget) were not executed because genuine AI was descoped (D77).',
 'The AI-written code was verified by automated tests the same AI wrote; independent human code review has not been done.',
 'Not yet done: manual screen-reader pass; contrast check of text over the moving background; Firefox and WebKit desktop re-runs after the latest UI; two known open WebKit checks from earlier steps; the friend re-test; physical-phone testing beyond the one friend session.',
 'The security model is demo-grade (see trade-offs). No real or confidential data was used or should be entered.'])

story += [P('8. Submission checklist status (Step 12 verification)', H2)]
story.append(table([
    [HC('Item'), HC('Status')],
    [C('PRD, maximum two pages'), C('Verified: deliverables/WorkRadar_PRD.pdf is 2 pages. (The 28-page Master PRD is supporting material, not the submission PRD.)')],
    [C('AI workflow document'), C('This document: deliverables/WorkRadar_AI_Workflow.pdf.')],
    [C('Source code'), C('Verified: public GitHub repository https://github.com/kunalmahurkar73-collab/WorkRadar (last push 19 Dec 2026).')],
    [C('UX design file or shareable link'), C('<b>Not found in the repository</b>. Owner to add the Stitch/Figma/Claude design link before submitting.')],
    [C('Demo video, 5–7 minutes'), C('<b>Not yet verified</b>: owner records it. Suggested script: problem, key decisions (D77 simulated AI, D78–D81), live app tour, this AI workflow, future improvements. State clearly that the AI is simulated.')],
], [52*mm, 122*mm]))

doc = SimpleDocTemplate('deliverables/WorkRadar_AI_Workflow.pdf', pagesize=A4, leftMargin=18*mm, rightMargin=18*mm, topMargin=15*mm, bottomMargin=15*mm,
                        title='WorkRadar — AI Workflow Document', author='Kunal Mahurkar')
def footer(canvas, d):
    canvas.saveState(); canvas.setFont('Helvetica', 8); canvas.setFillColor(colors.HexColor('#666666'))
    canvas.drawString(18*mm, 9*mm, 'WorkRadar · AI Workflow · synthetic demo · simulated AI'); canvas.drawRightString(A4[0]-18*mm, 9*mm, f'Page {d.page}'); canvas.restoreState()
doc.build(story, onFirstPage=footer, onLaterPages=footer)
print('built')
