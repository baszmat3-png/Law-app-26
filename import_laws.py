# -*- coding: utf-8 -*-
"""
أداة استيراد نصوص القوانين الى articles.js

طريقة الاستخدام:
1) ضع ملفات القوانين (txt او pdf او docx) داخل مجلد texts/
   - يفضل ان يحتوي اسم الملف على "رقم X لسنة Y"  مثل:  القانون المدني 40 لسنة 1951.pdf
   - او يكون الاسم مطابقا لعنوان القانون في laws.js
   تنزيل تلقائي:  python3 import_laws.py --auto   (يحاول جلب الملفات من service.gov.krd ثم يستوردها)
2) (اختياري) لتنزيل ملفات من روابط: اكتب في urls.txt سطرا لكل قانون بالشكل:
       عنوان القانون كما في laws.js | الرابط
   ثم شغّل:  python3 import_laws.py --download     (يحتاج انترنت على جهازك)
3) شغّل:  python3 import_laws.py
   فينتج articles.js ويطبع تقريرا بالقوانين التي لم تُطابق او لم يُستخرج لها مواد.


للـ docx:  pip install python-docx
"""
import re, json, glob, os, sys, subprocess, urllib.request

def nd(s): return s.translate(str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789"))

def fix(s):
    # حروف فارسية/اردية تظهر عند استخراج النص من PDF -> حروف عربية
    for a, b in (("ھ", "ه"), ("ە", "ه"), ("ۀ", "ه"), ("ی", "ي"), ("ې", "ي"), ("ک", "ك")):
        s = s.replace(a, b)
    s = re.sub(r"(\d+)\s*(المادة)\b", r"\2 \1", s)          # "1المادة" -> "المادة 1"
    s = re.sub(r"\s*الاحكام المرتبطة بالمادة", "", s)
    return s

def norm(s):
    s = nd(s)
    s = re.sub(r"[\u064B-\u0652\u0640]", "", s)
    s = s.replace("أ", "ا").replace("إ", "ا").replace("آ", "ا").replace("ى", "ي").replace("ة", "ه")
    return re.sub(r"\s+", " ", s).strip()

def key_of(s):
    m = re.search(r"(?:رقم)?\s*\(?(\d+)\)?\s*لسنه\s*(\d{4})", norm(s))
    return (m.group(1), m.group(2)) if m else None

def load_titles():
    src = open("laws.js", encoding="utf8").read()
    m = re.search(r"LAWS_AR\s*=\s*(\[.*?\])\s*;", src, re.S)
    return json.loads(m.group(1))

def read_file(path):
    ext = os.path.splitext(path)[1].lower()
    if ext == ".txt":
        for enc in ("utf-8", "utf-8-sig", "cp1256"):
            try: return open(path, encoding=enc).read()
            except Exception: pass
    if ext == ".pdf":
        try:
            return subprocess.run(["pdftotext", "-enc", "UTF-8", path, "-"], capture_output=True, text=True, check=True).stdout
        except Exception:
            try:
                from pypdf import PdfReader
                return "\n".join(p.extract_text() or "" for p in PdfReader(path).pages)
            except Exception as e:
                print("  تعذر قراءة", path, e); return ""
    if ext == ".docx":
        try:
            import docx
            return "\n".join(p.text for p in docx.Document(path).paragraphs)
        except Exception as e:
            print("  تعذر قراءة", path, e); return ""
    return ""

ART = re.compile(r"(?:^|\n)[ \t]*(?:المادة|مادة)[ \t]*[\(\-–\[]?[ \t]*(\d+)[ \t]*[\)\-–\]:/\.]*", re.M)

def parse(t):
    t = nd(fix(t))
    ms = list(ART.finditer(t))
    out, seen = [], set()
    for i, m in enumerate(ms):
        n = m.group(1)
        body = t[m.end(): ms[i + 1].start() if i + 1 < len(ms) else len(t)].strip()
        if n in seen or not body: continue
        seen.add(n); out.append({"n": n, "t": body})
    return out

def download():
    os.makedirs("texts", exist_ok=True)
    if not os.path.exists("urls.txt"): sys.exit("لا يوجد urls.txt")
    for line in open("urls.txt", encoding="utf8"):
        if "|" not in line: continue
        title, url = [x.strip() for x in line.split("|", 1)]
        ext = os.path.splitext(url.split("?")[0])[1].lower() or ".txt"
        dest = os.path.join("texts", re.sub(r'[\\/:*?"<>|]', "", title) + ext)
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            open(dest, "wb").write(urllib.request.urlopen(req, timeout=60).read()); print("تم:", title)
        except Exception as e:
            print("فشل:", title, e)

BASE = "https://service.gov.krd/sites/default/files/uploaded-laws/%s-%s-law%s.pdf"

def auto():
    """يحاول تنزيل كل قانون من service.gov.krd بنمط الرقم-السنة (مؤكد لقانون 40-1951). ما فشل يُسجَّل في failed.txt"""
    os.makedirs("texts", exist_ok=True); failed = []
    for t in load_titles():
        k = key_of(t)
        dest = os.path.join("texts", re.sub(r'[\\/:*?"<>|]', "", t) + ".pdf")
        if not k or os.path.exists(dest):
            if not k: failed.append(t)
            continue
        ok = False
        for suf in ("_0", "", "_1"):
            try:
                req = urllib.request.Request(BASE % (k[0], k[1], suf), headers={"User-Agent": "Mozilla/5.0"})
                data = urllib.request.urlopen(req, timeout=60).read()
                if data[:4] == b"%PDF": open(dest, "wb").write(data); ok = True; print("تم:", t); break
            except Exception: pass
        if not ok: failed.append(t); print("فشل:", t)
    open("failed.txt", "w", encoding="utf8").write("\n".join(failed))
    print("لم ينزل %d قانون (في failed.txt) - حمّلها يدويا الى texts/" % len(failed))

def main():
    if "--auto" in sys.argv: auto()
    if "--download" in sys.argv: download()
    titles = load_titles()
    by_key, by_norm = {}, {norm(t): t for t in titles}
    for t in titles:
        k = key_of(t)
        if k: by_key[k] = t
    out, unmatched = {}, []
    if os.path.exists("articles.js"):  # الابقاء على ما استورد سابقا
        try: out = json.loads(re.search(r"=\s*(\{.*\})\s*;", open("articles.js", encoding="utf8").read(), re.S).group(1))
        except Exception: out = {}
    for f in sorted(glob.glob("texts/*")):
        base = os.path.splitext(os.path.basename(f))[0]
        title = by_norm.get(norm(base))
        if not title:
            k = key_of(base)
            title = by_key.get(k) if k else None
        if not title and "دستور" in base: title = next((t for t in titles if t.strip() == "الدستور"), None)
        if not title: unmatched.append(base); continue
        arts = parse(read_file(f))
        if arts: out[title] = arts; print("%4d مادة  %s" % (len(arts), title))
        else: print("  لم تستخرج مواد من:", base)
    open("articles.js", "w", encoding="utf8").write("window.ARTICLES=" + json.dumps(out, ensure_ascii=False) + ";")
    print("\nالمجموع: %d من %d قانون" % (len(out), len(titles)))
    if unmatched:
        print("ملفات لم تطابق اي قانون (غيّر اسمها ليحوي 'رقم X لسنة Y'):"); [print("  -", u) for u in unmatched]
    missing = [t for t in titles if t not in out]
    open("missing.txt", "w", encoding="utf8").write("\n".join(missing))
    print("القوانين الناقصة محفوظة في missing.txt (%d)" % len(missing))

main()
