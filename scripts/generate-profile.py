"""Generate the public one-page professional profile. Requires reportlab."""
import json
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether
from xml.sax.saxutils import escape
root=Path(__file__).resolve().parents[1]
d=json.loads((root/'src/content/portfolio.json').read_text())
green=colors.HexColor('#526144')
ink=colors.HexColor('#26302a')
muted=colors.HexColor('#4f5750')
s={
 'name':ParagraphStyle('name',fontName='Helvetica-Bold',fontSize=27,leading=31,textColor=ink,spaceAfter=5),
 'subtitle':ParagraphStyle('sub',fontName='Helvetica',fontSize=11,leading=15,textColor=green,spaceAfter=7),
 'contact':ParagraphStyle('contact',fontName='Helvetica',fontSize=9,leading=13,textColor=muted,spaceAfter=14),
 'section':ParagraphStyle('section',fontName='Helvetica-Bold',fontSize=11,leading=15,textColor=green,spaceBefore=13,spaceAfter=6),
 'body':ParagraphStyle('body',fontName='Helvetica',fontSize=11,leading=15,textColor=ink,spaceAfter=5)
}
flow=[]
def para(t,style='body'):flow.append(Paragraph(t,s[style]))
def sec(t):para(escape(t.upper()),'section')
def line(name,desc):para('<b>'+escape(name)+'</b>  |  '+escape(desc))
para('Amnas Ahamed','name')
para('Founder  /  Product builder  /  Educator','subtitle')
para('Kozhikode, Kerala, India  |  <link href="https://amnasahamed.com/">amnasahamed.com</link>  |  <link href="https://www.linkedin.com/in/amnasahamed/">LinkedIn</link>  |  <link href="https://github.com/amnasahamed">GitHub</link>','contact')
para('I build education products, useful software and operational systems. My background combines computer science, business operations, applied AI and creative delivery.')
sec('Current professional work')
line('Claps Learn - Co-founder & CTO','Technology innovation and personalized learning systems for one-to-one online education.')
line('Base of Stars - Founder','Custom software, automation, systems design and digital product delivery.')
line('Pelago Consultants - Founding Partner','Business consulting, compliance and digital workflows.')
sec('Selected products')
for p in d['projects'][:5]:
 line(p['title'],p['summary'])
sec('Earlier experience')
line('Edapt × IIT Madras Pravartak (from 2024)','Applied AI Mastery Program - GenAI education and product management.')
line('Desgro Creatives (2023–2025)','Technology consulting and creative operations.')
line('Magnolabs (2022–2024)','Project management and no-code digital systems.')
line('CodeAce / Edapt / CIGI (2019–2021)','Video, educational content, media and public relations roles.')
sec('Education & qualification')
line('Pondicherry University','MBA, Operations & Marketing (2021–2023); UGC NET in Management.')
line('University of Calicut','B.Sc Computer Science (2016–2020).')
line('Annamalai University','Bachelor’s degree, Economics (2019–2021).')
def page(c,doc):
 c.setStrokeColor(green);c.setLineWidth(1);c.line(42,42,A4[0]-42,42)
 c.setFont('Helvetica',8);c.setFillColor(muted);c.drawString(42,28,'Public professional profile  •  '+d['updated']);c.drawRightString(A4[0]-42,28,str(doc.page))
doc=SimpleDocTemplate(str(root/'public/images/Profile.pdf'),pagesize=A4,leftMargin=42,rightMargin=42,topMargin=38,bottomMargin=52,title='Amnas Ahamed | Professional Profile',author='Amnas Ahamed')
doc.build(flow,onFirstPage=page,onLaterPages=page)
