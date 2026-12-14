from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph
from xml.sax.saxutils import escape


def render_resume(path, profile, english, period):
    """One-page, text-selectable CV in the reference's traditional layout."""
    width, height = A4
    left, right = 72, width - 72
    pdf = canvas.Canvas(str(path), pagesize=A4)
    pdf.setTitle(profile['name'] + ' - Resume')
    pdf.setAuthor(profile['name'])
    y = height - 75
    pdf.setFont('Times-Bold', 16)
    pdf.drawCentredString(width / 2, y, profile['name'])
    y -= 19
    pdf.setFont('Times-Bold', 10)
    pdf.drawCentredString(width / 2, y, profile['contact']['email'] + '  |  liyigang.org')
    y -= 28

    def heading(text):
        nonlocal y
        pdf.setFont('Times-Bold', 12)
        pdf.drawString(left, y, text)
        y -= 23

    def entry(name, role, dates):
        nonlocal y
        pdf.setFont('Times-Bold', 11.5)
        pdf.drawString(left, y, name)
        y -= 15
        pdf.setFont('Times-Italic', 11.5)
        pdf.drawString(left, y, role)
        pdf.setFont('Times-Roman', 11.5)
        pdf.drawRightString(right, y, dates)
        y -= 17

    def paragraph(text, x=left, bullet=False):
        nonlocal y
        style = ParagraphStyle('resume_body', fontName='Times-Roman', fontSize=11.5, leading=15)
        para = Paragraph(text, style)
        _, h = para.wrap(right-x, height)
        if bullet:
            pdf.circle(left+3, y-6, 2.1, fill=1, stroke=0)
        para.drawOn(pdf, x, y-h)
        y -= h + 1

    heading('EDUCATION')
    for f in profile['education']:
        entry(f['institution'], english['education'][f['id']]['degree'], period(f))
    y -= 12
    heading('RELEVANT EXPERIENCE')
    for f in profile['experience']:
        e = english['experience'][f['id']]
        entry(f['company'], e['role'], period(f))
        y -= 2
        for text in e['bullets']:
            paragraph(escape(text), left+18, bullet=True)
        y -= 15
    groups = profile['skillGroups']
    core = groups.get('production', []) + groups.get('application', [])
    paragraph('<b>SKILLS:</b> ' + escape(', '.join(core)))
    for group in ('labs', 'learning'):
        if groups.get(group):
            paragraph('<b>' + escape(english['skillLabels'][group]) + ':</b> ' + escape(', '.join(groups[group])))
    for cert in profile['certifications']:
        label = escape(cert['name'])
        if cert.get('url'):
            label = '<link href="' + escape(cert['url']) + '"><u>' + label + '</u></link>'
        paragraph('<b>Certification:</b> ' + label)
    if y < 48:
        raise ValueError('Resume exceeds the single-page layout; shorten content or adjust spacing.')
    pdf.showPage()
    pdf.save()
