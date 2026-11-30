from pathlib import Path
from shutil import copyfile
from zipfile import ZIP_DEFLATED, ZipFile
import sys


ROOT = Path(__file__).resolve().parent.parent
DOWNLOADS = ROOT / "public" / "downloads"
DOWNLOADS.mkdir(parents=True, exist_ok=True)

FILES = [
    ("index.html", "HTML", "html", "المجلد الرئيسي للموقع. ملف HTML الذي يشغل واجهة React."),
    ("src/App.tsx", "TypeScript مع JSX (TSX)", "tsx", "داخل مجلد src. استبدل محتوى App.tsx كاملا بهذا الكود."),
    ("src/index.css", "CSS", "css", "داخل مجلد src. استبدل محتوى index.css كاملا بهذا التنسيق."),
    ("src/main.tsx", "TypeScript مع JSX (TSX)", "tsx", "داخل مجلد src. ملف تشغيل React واستيراد التنسيق."),
    ("package.json", "JSON", "json", "المجلد الرئيسي. تعريف المكتبات وأوامر التشغيل."),
    ("vite.config.ts", "TypeScript", "typescript", "المجلد الرئيسي. إعدادات أداة البناء Vite."),
    ("tsconfig.json", "JSON مع تعليقات", "jsonc", "المجلد الرئيسي. إعدادات TypeScript."),
    ("public/favicon.svg", "SVG (XML)", "xml", "داخل مجلد public. أيقونة الموقع."),
    (".gitignore", "نص إعدادات Git", "text", "المجلد الرئيسي. يستثني الملفات المولدة من Git."),
    ("playwright.config.ts", "TypeScript", "typescript", "المجلد الرئيسي. إعداد اختبارات المتصفح، وليس مطلوبا لعرض الصفحة."),
    ("tests/portfolio.spec.ts", "TypeScript", "typescript", "داخل مجلد tests. اختبارات المحتوى والتنقل والروابط والتجاوب وإمكانية الوصول."),
]


def package_source():
    sections = [
        "# الأكواد الكاملة لملف أعمال أغيد Aghiad\n",
        "كل مربع أدناه يحتوي ملفا واحدا كاملا. انسخ محتوى المربع فقط إلى المسار المحدد فوقه، مع الحفاظ على امتداد الملف. عند التعديل، استبدل النسخة القديمة كاملة.\n",
        "هذه نسخة React وTypeScript، وليست Java أو ملفات HTML تعمل وحدها دون بناء. لا تخلط TSX بملفات JavaScript. اتبع README-AR.md للتشغيل والنشر.\n",
        "يجب نسخ public/images وsrc/assets/fonts وpublic/licenses من الحزمة أيضا. الصور والخطوط ملفات ثنائية لا تنسخ من مربعات نصية. ملف package-lock.json مرفق كاملا في الحزمة، أو يولد تلقائيا عند تنفيذ npm install.\n",
    ]
    for index, (name, language, fence, location) in enumerate(FILES, 1):
        code = (ROOT / name).read_text(encoding="utf-8").rstrip()
        sections.extend([
            f"## الملف {index}: `{name}`\n",
            f"اللغة: **{language}**\n\nالمكان: {location}\n",
            f"```{fence}\n{code}\n```\n",
        ])
    (ROOT / "SOURCE-CODE.md").write_text("\n".join(sections), encoding="utf-8")
    copyfile(ROOT / "SOURCE-CODE.md", DOWNLOADS / "SOURCE-CODE.md")
    copyfile(ROOT / "README-AR.md", DOWNLOADS / "README-AR.md")

    root_files = [
        "index.html", "package.json", "package-lock.json", "vite.config.ts",
        "tsconfig.json", "playwright.config.ts", ".gitignore",
        "README-AR.md", "SOURCE-CODE.md",
    ]
    paths = [ROOT / name for name in root_files]
    for folder in ["src", "public", "tests", "scripts"]:
        for path in (ROOT / folder).rglob("*"):
            if path.is_file() and DOWNLOADS not in path.parents:
                paths.append(path)

    target = DOWNLOADS / "aghiad-portfolio-source.zip"
    with ZipFile(target, "w", ZIP_DEFLATED) as archive:
        for path in sorted(set(paths)):
            archive.write(path, Path("aghiad-portfolio") / path.relative_to(ROOT))
    print(f"Source package: {target.relative_to(ROOT)} ({len(paths)} files)")
    print("Complete file-by-file code: SOURCE-CODE.md")


def package_site():
    target = DOWNLOADS / "aghiad-ready-to-publish.zip"
    with ZipFile(target, "w", ZIP_DEFLATED) as archive:
        for path in sorted((ROOT / "dist").rglob("*")):
            relative = path.relative_to(ROOT / "dist")
            if path.is_file() and "downloads" not in relative.parts:
                archive.write(path, relative)
    print(f"Ready-to-publish package: {target.relative_to(ROOT)}")


if "--site" in sys.argv:
    package_site()
else:
    package_source()