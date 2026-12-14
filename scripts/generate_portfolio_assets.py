"""Generate static recruitment assets from the same content as the website."""
import json
from datetime import datetime
from pathlib import Path
from xml.sax.saxutils import escape

from PIL import Image, ImageDraw, ImageFont
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph, SimpleDocTemplate, KeepTogether

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'content'
PUBLIC = ROOT / 'site' / 'nextjs-terminal-site' / 'public'
PUBLIC.mkdir(parents=True, exist_ok=True)
p = json.loads((CONTENT / 'profile.json').read_text(encoding='utf-8'))
en = json.loads((CONTENT / 'en.json').read_text(encoding='utf-8'))


def period(fact):
    def fmt(s):
        return datetime.strptime(s, '%Y-%m').strftime('%b %Y')
    start, end = fact.get('start'), fact.get('end')
    if start and end:
        return f'{fmt(start)} - {fmt(end)}'
    if start:
        return f'From {fmt(start)} (earlier role)'
    if end:
        return f'Until {fmt(end)} (later role)'
    return ''


def resume():
    doc = SimpleDocTemplate(str(PUBLIC / 'resume.pdf'), pagesize=A4,
                            leftMargin=42, rightMargin=42, topMargin=34, bottomMargin=34,
                            title=f'{p["name"]} - Resume', author=p['name'])
    ink, accent = colors.HexColor('#18202B'), colors.HexColor('#166B58')
    def style(name, size, leading, **kwargs):
        return ParagraphStyle(name, fontName='Helvetica', fontSize=size, leading=leading,
                              textColor=ink, **kwargs)
    title = style('title', 24, 27, spaceAfter=3)
    sub = style('sub', 12, 15, spaceAfter=5)
    small = style('small', 9, 12, spaceAfter=7)
    header = ParagraphStyle('header', fontName='Helvetica-Bold', fontSize=10.5, leading=13,
                            textColor=accent, spaceBefore=9, spaceAfter=4)
    body = style('body', 9.5, 12.5, spaceAfter=3)
    role = style('role', 10, 13, spaceBefore=5, spaceAfter=2)
    bullet = style('bullet', 9.5, 12.5, leftIndent=11, firstLineIndent=-9, spaceAfter=2)
    flow = []
    def add(text, sty):
        flow.append(Paragraph(text, sty))
    add(escape(p['name']), title)
    add(escape(en['about']['role']), sub)
    add(escape(f"{p['location']} | {p['contact']['email']} | liyigang.org"), small)
    add('<link href="'+escape(p['contact']['linkedin'])+'">LinkedIn</link>  |  <link href="'+escape(p['contact']['github'])+'">GitHub</link>', small)
    add('PROFILE', header)
    add(escape(en['about']['bio']), body)
    add('EXPERIENCE', header)
    for f in p['experience']:
        e = en['experience'][f['id']]
        line = '<b>'+escape(e['role'])+' - '+escape(f['company'])+'</b>'
        if period(f):
            line += ' | '+escape(period(f))
        block = [Paragraph(line, role)]
        block += [Paragraph('- '+escape(text), bullet) for text in e['bullets']]
        flow.append(KeepTogether(block))
    add('EDUCATION & CERTIFICATIONS', header)
    for f in p['education']:
        add('<b>'+escape(en['education'][f['id']]['degree'])+'</b> | '+escape(f['institution'])+' | '+escape(period(f)), body)
    for cert in p['certifications']:
        add('<b>'+escape(cert['name'])+'</b>' + (' | <link href="'+escape(cert['url'])+'">Verify credential</link>' if cert.get('url') else ''), body)
    add('TECHNICAL SKILLS', header)
    for group, skills in p['skillGroups'].items():
        add('<b>'+escape(en['skillLabels'][group])+':</b> '+escape(', '.join(skills)), body)
    doc.build(flow)


def social():
    image = Image.new('RGB', (1200, 630), '#10161D')
    draw = ImageDraw.Draw(image)
    def font(size, bold=False):
        try:
            return ImageFont.truetype('DejaVuSans-Bold.ttf' if bold else 'DejaVuSans.ttf', size)
        except OSError:
            return ImageFont.load_default(size=size)
    draw.rectangle((0, 0, 16, 630), fill='#38C79B')
    draw.text((76, 64), 'ENGINEERING PORTFOLIO', font=font(28, True), fill='#38C79B')
    draw.text((72, 143), p['name'], font=font(94, True), fill='#FFFFFF')
    draw.text((78, 277), 'System Engineer', font=font(52, True), fill='#E5E7EB')
    draw.text((80, 348), 'IT Infrastructure & Operations', font=font(38), fill='#B7C1CB')
    draw.line((80, 442, 1120, 442), fill='#33414F', width=2)
    draw.text((80, 474), 'RHCSA  /  Linux  /  Automation  /  Singapore', font=font(30), fill='#E5E7EB')
    draw.text((80, 542), 'liyigang.org', font=font(29, True), fill='#38C79B')
    image.save(PUBLIC / 'social.png', optimize=True)


def sitemap():
    paths = ['/', '/resume/', '/projects/', '/projects/portfolio/', '/projects/cloud-infrastructure-labs/', '/projects/shift-roster-planner/', '/projects/thought-engine/', '/blog/', '/contact/']
    for post in p['blog']:
        slug = post['slug']
        if any((CONTENT / 'blog' / (slug + ext)).is_file() for ext in ('.md', '.en.md', '.zh.md')):
            paths.append('/blog/' + slug + '/')
    urls = [route for path in paths for route in (path, '/zh' + path)]
    entries = '\n'.join(f'  <url><loc>https://liyigang.org{escape(route)}</loc></url>' for route in urls)
    (PUBLIC / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+entries+'\n</urlset>\n', encoding='utf-8')


if __name__ == '__main__':
    resume()
    social()
    sitemap()
