from __future__ import annotations

from pathlib import Path

from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.style import WD_STYLE_TYPE
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import LETTER
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import KeepTogether, Paragraph, SimpleDocTemplate


ROOT = Path(__file__).resolve().parents[1]
CV_DIR = ROOT / "public" / "cv"
DOCX_PATH = CV_DIR / "arthur-dubos-cv.docx"
PDF_PATH = CV_DIR / "arthur-dubos-cv-ats.pdf"

INK = "1C1819"
MUTED = "524B4D"
ACCENT = "B81E31"


PROFILE = (
    "Développeur fullstack diplômé d'un BUT Informatique en 2025. Je conçois des applications "
    "web complètes, de l'interface au déploiement, avec une attention particulière portée à la "
    "maintenabilité, la sécurité, les tests et les contraintes de production."
)

SKILL_LINES = [
    ("Frontend", "TypeScript, JavaScript, React, Next.js, HTML, CSS"),
    ("Backend", "Node.js, NestJS, Express.js, Laravel, Python, API REST"),
    ("Données", "PostgreSQL, MySQL, MongoDB, Prisma, transactions SQL"),
    ("Tests et production", "Jest, tests unitaires, intégration, E2E, Git, GitHub Actions, Docker, CI/CD, Caddy, VPS"),
]

EXPERIENCES = [
    {
        "title": "Développeur logiciel stagiaire - Manumesure",
        "date": "Janvier 2025 - Juin 2025 (6 mois)",
        "bullets": [
            "Développé des écrans, modèles et fonctionnalités métier pour une application Python sous Windows utilisée au quotidien par environ 100 techniciens dans 10 agences.",
            "Intégré la communication avec des appareils connectés en USB ainsi que la manipulation et la génération de documents PDF.",
            "Adapté l'application aux contraintes matérielles, documentaires et opérationnelles de son environnement d'utilisation.",
        ],
    },
    {
        "title": "Développeur web stagiaire - IUT Grand Ouest Normandie",
        "date": "2024 (8 semaines)",
        "bullets": [
            "Conçu depuis zéro une application Laravel et MySQL de gestion des absences non justifiées, prévue pour environ 240 étudiants et 10 enseignants.",
            "Développé le dépôt et la validation des justificatifs, l'envoi automatisé d'e-mails, plusieurs rôles et une FAQ.",
            "Intégré l'authentification CAS de l'Université de Caen pour des parcours adaptés aux étudiants et aux équipes pédagogiques.",
        ],
    },
]

PROJECT_BULLETS = [
    "Conçu et développé une plateforme fullstack réunissant une boutique Next.js, un back-office Next.js et une API NestJS autour d'un même coeur métier.",
    "Implémenté le Click & Collect, Stripe Checkout, les webhooks signés et dédupliqués, cinq rôles métier, les stocks, lots et précommandes avec transactions et verrous PostgreSQL.",
    "Couvert les flux critiques par des tests unitaires, d'intégration et E2E, puis automatisé la livraison avec GitHub Actions, Docker, Caddy, staging et production sur VPS.",
]


def set_run_font(run, *, size: float, bold: bool = False, color: str = INK) -> None:
    run.font.name = "Calibri"
    run._element.get_or_add_rPr().rFonts.set(qn("w:ascii"), "Calibri")
    run._element.get_or_add_rPr().rFonts.set(qn("w:hAnsi"), "Calibri")
    run.font.size = Pt(size)
    run.bold = bold
    run.font.color.rgb = RGBColor.from_string(color)


def configure_style(style, *, size: float, bold: bool, color: str, before: float, after: float, line: float) -> None:
    style.font.name = "Calibri"
    style._element.get_or_add_rPr().rFonts.set(qn("w:ascii"), "Calibri")
    style._element.get_or_add_rPr().rFonts.set(qn("w:hAnsi"), "Calibri")
    style.font.size = Pt(size)
    style.font.bold = bold
    style.font.color.rgb = RGBColor.from_string(color)
    style.paragraph_format.space_before = Pt(before)
    style.paragraph_format.space_after = Pt(after)
    style.paragraph_format.line_spacing = line


def add_bullet_numbering(document: Document) -> int:
    numbering = document.part.numbering_part.element
    abstract_ids = [int(node.get(qn("w:abstractNumId"))) for node in numbering.findall(qn("w:abstractNum"))]
    num_ids = [int(node.get(qn("w:numId"))) for node in numbering.findall(qn("w:num"))]
    abstract_id = max(abstract_ids, default=0) + 1
    num_id = max(num_ids, default=0) + 1

    abstract = OxmlElement("w:abstractNum")
    abstract.set(qn("w:abstractNumId"), str(abstract_id))
    multi = OxmlElement("w:multiLevelType")
    multi.set(qn("w:val"), "singleLevel")
    abstract.append(multi)

    level = OxmlElement("w:lvl")
    level.set(qn("w:ilvl"), "0")
    start = OxmlElement("w:start")
    start.set(qn("w:val"), "1")
    level.append(start)
    num_fmt = OxmlElement("w:numFmt")
    num_fmt.set(qn("w:val"), "bullet")
    level.append(num_fmt)
    level_text = OxmlElement("w:lvlText")
    level_text.set(qn("w:val"), "•")
    level.append(level_text)
    justification = OxmlElement("w:lvlJc")
    justification.set(qn("w:val"), "left")
    level.append(justification)
    paragraph_props = OxmlElement("w:pPr")
    tabs = OxmlElement("w:tabs")
    tab = OxmlElement("w:tab")
    tab.set(qn("w:val"), "num")
    tab.set(qn("w:pos"), "346")
    tabs.append(tab)
    paragraph_props.append(tabs)
    indent = OxmlElement("w:ind")
    indent.set(qn("w:left"), "346")
    indent.set(qn("w:hanging"), "173")
    paragraph_props.append(indent)
    level.append(paragraph_props)
    abstract.append(level)
    numbering.append(abstract)

    num = OxmlElement("w:num")
    num.set(qn("w:numId"), str(num_id))
    abstract_ref = OxmlElement("w:abstractNumId")
    abstract_ref.set(qn("w:val"), str(abstract_id))
    num.append(abstract_ref)
    numbering.append(num)
    return num_id


def add_docx_bullet(document: Document, num_id: int, text: str) -> None:
    paragraph = document.add_paragraph(style="CV Bullet")
    num_props = OxmlElement("w:numPr")
    level = OxmlElement("w:ilvl")
    level.set(qn("w:val"), "0")
    number = OxmlElement("w:numId")
    number.set(qn("w:val"), str(num_id))
    num_props.append(level)
    num_props.append(number)
    paragraph._p.get_or_add_pPr().append(num_props)
    paragraph.add_run(text)


def add_docx_section(document: Document, title: str) -> None:
    document.add_paragraph(title.upper(), style="Heading 1")


def add_docx_entry_header(document: Document, title: str, date: str) -> None:
    paragraph = document.add_paragraph(style="CV Entry")
    title_run = paragraph.add_run(title)
    title_run.bold = True
    paragraph.add_run(f" | {date}")


def build_docx() -> None:
    document = Document()
    section = document.sections[0]
    section.start_type = WD_SECTION.NEW_PAGE
    section.page_width = Inches(8.5)
    section.page_height = Inches(11)
    section.top_margin = Inches(0.52)
    section.bottom_margin = Inches(0.52)
    section.left_margin = Inches(0.62)
    section.right_margin = Inches(0.62)
    section.header_distance = Inches(0.3)
    section.footer_distance = Inches(0.3)

    styles = document.styles
    configure_style(styles["Normal"], size=9.5, bold=False, color=INK, before=0, after=2, line=1.03)
    configure_style(styles["Heading 1"], size=10.7, bold=True, color=ACCENT, before=5, after=2, line=1.0)
    styles["Heading 1"].paragraph_format.keep_with_next = True

    entry_style = styles.add_style("CV Entry", WD_STYLE_TYPE.PARAGRAPH)
    configure_style(entry_style, size=9.8, bold=False, color=INK, before=2, after=1, line=1.0)
    entry_style.paragraph_format.keep_with_next = True

    bullet_style = styles.add_style("CV Bullet", WD_STYLE_TYPE.PARAGRAPH)
    configure_style(bullet_style, size=9.1, bold=False, color=INK, before=0, after=1.2, line=1.0)
    bullet_style.paragraph_format.left_indent = Inches(0.24)
    bullet_style.paragraph_format.first_line_indent = Inches(-0.12)

    document.core_properties.title = "CV - Arthur Dubos - Développeur fullstack"
    document.core_properties.subject = "Curriculum vitae ATS - développement fullstack"
    document.core_properties.keywords = (
        "TypeScript, React, Next.js, NestJS, PostgreSQL, Docker, Python, Laravel, CI/CD"
    )

    name = document.add_paragraph()
    name.paragraph_format.space_after = Pt(0)
    name_run = name.add_run("ARTHUR DUBOS")
    set_run_font(name_run, size=22, bold=True)

    role = document.add_paragraph()
    role.paragraph_format.space_after = Pt(2)
    role_run = role.add_run("DÉVELOPPEUR FULLSTACK")
    set_run_font(role_run, size=10.5, bold=True, color=ACCENT)

    contact = document.add_paragraph()
    contact.paragraph_format.space_after = Pt(4)
    contact.paragraph_format.line_spacing = 1.0
    contact_run = contact.add_run(
        "arthur.dubos23@gmail.com | arthurdubos.fr | linkedin.com/in/arthur-dubos | github.com/Sylapho"
    )
    set_run_font(contact_run, size=8.6, color=MUTED)

    add_docx_section(document, "Profil")
    document.add_paragraph(PROFILE)

    add_docx_section(document, "Compétences techniques")
    for label, values in SKILL_LINES:
        paragraph = document.add_paragraph()
        paragraph.paragraph_format.space_after = Pt(1)
        label_run = paragraph.add_run(f"{label} : ")
        label_run.bold = True
        paragraph.add_run(values)

    num_id = add_bullet_numbering(document)

    add_docx_section(document, "Expérience professionnelle")
    for experience in EXPERIENCES:
        add_docx_entry_header(document, experience["title"], experience["date"])
        for bullet in experience["bullets"]:
            add_docx_bullet(document, num_id, bullet)

    add_docx_section(document, "Projet fullstack")
    add_docx_entry_header(
        document,
        "Les Cocottes de Diane - Développeur fullstack",
        "Projet déployé en production - développement actif",
    )
    for bullet in PROJECT_BULLETS:
        add_docx_bullet(document, num_id, bullet)
    technologies = document.add_paragraph()
    technologies.paragraph_format.space_after = Pt(1)
    technologies.add_run("Technologies : ").bold = True
    technologies.add_run(
        "TypeScript, React, Next.js, NestJS, PostgreSQL, Prisma, Better Auth, Stripe, Resend, Docker, GitHub Actions."
    )
    links = document.add_paragraph()
    links.paragraph_format.space_after = Pt(1)
    links.add_run("Liens : ").bold = True
    links.add_run("lescocottesdediane.fr | github.com/Sylapho/les-cocottes-de-diane")

    add_docx_section(document, "Formation")
    add_docx_entry_header(
        document,
        "BUT Informatique - IUT Grand Ouest Normandie / Université de Caen",
        "Diplôme obtenu en 2025",
    )

    CV_DIR.mkdir(parents=True, exist_ok=True)
    document.save(DOCX_PATH)


def pdf_styles() -> dict[str, ParagraphStyle]:
    styles = getSampleStyleSheet()
    return {
        "name": ParagraphStyle(
            "Name",
            parent=styles["Normal"],
            fontName="Helvetica-Bold",
            fontSize=22,
            leading=22,
            textColor=HexColor(f"#{INK}"),
            spaceAfter=0,
        ),
        "role": ParagraphStyle(
            "Role",
            parent=styles["Normal"],
            fontName="Helvetica-Bold",
            fontSize=10.5,
            leading=11,
            textColor=HexColor(f"#{ACCENT}"),
            spaceAfter=2,
        ),
        "contact": ParagraphStyle(
            "Contact",
            parent=styles["Normal"],
            fontName="Helvetica",
            fontSize=8.5,
            leading=10,
            textColor=HexColor(f"#{MUTED}"),
            spaceAfter=4,
        ),
        "section": ParagraphStyle(
            "Section",
            parent=styles["Heading1"],
            fontName="Helvetica-Bold",
            fontSize=10.7,
            leading=11.5,
            textColor=HexColor(f"#{ACCENT}"),
            spaceBefore=5,
            spaceAfter=2,
            keepWithNext=True,
        ),
        "body": ParagraphStyle(
            "Body",
            parent=styles["Normal"],
            fontName="Helvetica",
            fontSize=9.5,
            leading=11,
            textColor=HexColor(f"#{INK}"),
            alignment=TA_LEFT,
            spaceAfter=2,
        ),
        "entry": ParagraphStyle(
            "Entry",
            parent=styles["Normal"],
            fontName="Helvetica",
            fontSize=9.8,
            leading=10.8,
            textColor=HexColor(f"#{INK}"),
            spaceBefore=2,
            spaceAfter=1,
            keepWithNext=True,
        ),
        "bullet": ParagraphStyle(
            "Bullet",
            parent=styles["Normal"],
            fontName="Helvetica",
            fontSize=9.2,
            leading=10.7,
            textColor=HexColor(f"#{INK}"),
            leftIndent=12,
            firstLineIndent=0,
            spaceAfter=1.2,
        ),
    }


def pdf_bullets(items: list[str], style: ParagraphStyle) -> list[Paragraph]:
    return [Paragraph(f"- {item}", style) for item in items]


def build_pdf() -> None:
    styles = pdf_styles()
    document = SimpleDocTemplate(
        str(PDF_PATH),
        pagesize=LETTER,
        rightMargin=0.62 * inch,
        leftMargin=0.62 * inch,
        topMargin=0.5 * inch,
        bottomMargin=0.5 * inch,
        title="CV - Arthur Dubos - Développeur fullstack",
        author="Arthur Dubos",
        subject="Curriculum vitae ATS - développement fullstack",
        keywords="TypeScript React Next.js NestJS PostgreSQL Docker Python Laravel CI/CD",
    )

    story = [
        Paragraph("ARTHUR DUBOS", styles["name"]),
        Paragraph("DÉVELOPPEUR FULLSTACK", styles["role"]),
        Paragraph(
            "<link href='mailto:arthur.dubos23@gmail.com'>arthur.dubos23@gmail.com</link> | "
            "<link href='https://arthurdubos.fr'>arthurdubos.fr</link> | "
            "<link href='https://www.linkedin.com/in/arthur-dubos/'>linkedin.com/in/arthur-dubos</link> | "
            "<link href='https://github.com/Sylapho'>github.com/Sylapho</link>",
            styles["contact"],
        ),
        Paragraph("PROFIL", styles["section"]),
        Paragraph(PROFILE, styles["body"]),
        Paragraph("COMPÉTENCES TECHNIQUES", styles["section"]),
    ]

    for label, values in SKILL_LINES:
        story.append(Paragraph(f"<b>{label} :</b> {values}", styles["body"]))

    story.append(Paragraph("EXPÉRIENCE PROFESSIONNELLE", styles["section"]))
    for experience in EXPERIENCES:
        story.append(
            KeepTogether(
                [
                    Paragraph(
                        f"<b>{experience['title']}</b> | {experience['date']}",
                        styles["entry"],
                    ),
                    *pdf_bullets(experience["bullets"], styles["bullet"]),
                ]
            )
        )

    story.extend(
        [
            Paragraph("PROJET FULLSTACK", styles["section"]),
            Paragraph(
                "<b>Les Cocottes de Diane - Développeur fullstack</b> | "
                "Projet déployé en production - développement actif",
                styles["entry"],
            ),
            *pdf_bullets(PROJECT_BULLETS, styles["bullet"]),
            Paragraph(
                "<b>Technologies :</b> TypeScript, React, Next.js, NestJS, PostgreSQL, Prisma, "
                "Better Auth, Stripe, Resend, Docker, GitHub Actions.",
                styles["body"],
            ),
            Paragraph(
                "<b>Liens :</b> lescocottesdediane.fr | github.com/Sylapho/les-cocottes-de-diane",
                styles["body"],
            ),
            Paragraph("FORMATION", styles["section"]),
            Paragraph(
                "<b>BUT Informatique - IUT Grand Ouest Normandie / Université de Caen</b> | "
                "Diplôme obtenu en 2025",
                styles["entry"],
            ),
        ]
    )

    CV_DIR.mkdir(parents=True, exist_ok=True)
    document.build(story)


if __name__ == "__main__":
    build_docx()
    build_pdf()
    print(DOCX_PATH)
    print(PDF_PATH)
