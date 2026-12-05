"""Fill the design copies with real content from ombudsman.az (Dec 2026) and the real logo."""
import re

D = "/home/claude/design"
OA = "https://ombudsman.az/az"


def news(i):
    return f"{OA}/news/{i}"


def load(n):
    return open(f"{D}/{n}.html", encoding="utf-8").read()


def save(n, s):
    open(f"{D}/{n}.html", "w", encoding="utf-8").write(s)


def R(s, old, new, count=1):
    n = s.count(old)
    assert n == count, (old[:80], n)
    return s.replace(old, new)


def seq(s, old, news_list):
    """Replace successive occurrences of `old` with items of news_list."""
    parts = s.split(old)
    assert len(parts) - 1 == len(news_list), (old[:60], len(parts) - 1)
    out = parts[0]
    for new, part in zip(news_list, parts[1:]):
        out += new + part
    return out


LOGO_IMG = '<img src="__LOGO__" alt="Ombudsman loqosu" style="width: {w}px; height: {h}px; object-fit: contain; flex-shrink: 0">'
# placeholder photo blocks become a branded panel with the logo watermark
PANEL = "background: linear-gradient(135deg, #0B2545 0%, #1D4E89 100%); display: flex; align-items: center; justify-content: center"
WATERMARK = '<img src="__LOGO__" alt="" aria-hidden="true" style="width: {w}%; max-width: {mx}px; opacity: 0.22">'


def photos(s):
    s = re.sub(
        r'background: #E6ECF2; border: 1px dashed #A9B6C4; display: flex; align-items: center; justify-content: center; color: #5A6778; font-size: 1[34]px">\[(?:Xəbər fotosu|Foto|Əsas foto|Rəsmi portret)\]',
        lambda m: PANEL + '">' + WATERMARK.format(w=34, mx=220),
        s,
    )
    return s


def common(s):
    s = re.sub(r'<div style="width: 52px; height: 52px; border-radius: 50%;[^"]*">LOQO</div>', LOGO_IMG.format(w=64, h=52), s)
    s = re.sub(r'<div style="width: 40px; height: 40px; border-radius: 50%;[^"]*">LOQO</div>', LOGO_IMG.format(w=49, h=40), s)
    s = re.sub(r'<span style="width: 40px; height: 40px; border-radius: 50%;[^"]*">LOQO</span>', LOGO_IMG.format(w=49, h=40), s)
    s = s.replace("Hacıbəyov", "Hacıbəyli")
    s = s.replace("© 2026 Ombudsman Aparatı", "© 2002–2026 Ombudsman. Bütün hüquqlar qorunur.")
    s = s.replace('<a href="#" style="color: #FFFFFF">ombudsman@ombudsman.az</a>', '<a href="mailto:ombudsman@ombudsman.az" style="color: #FFFFFF">ombudsman@ombudsman.az</a>')
    s = s.replace('<a href="#" style="color: #FFFFFF">apparat@ombudsman.az</a>', '<a href="mailto:apparat@ombudsman.az" style="color: #FFFFFF">apparat@ombudsman.az</a>')
    s = s.replace('>Canlı yayım</a>', '>Canlı yayım</a>')
    return photos(s)


# ---------------------------------------------------------------- Ana səhifə
s = common(load("Main"))
groups = [18, 17, 20, 19, 16, 21, 15, 14]
s = seq(s, '<a href="#" style="background: #FFFFFF; border: 1px solid #E3E8EE; border-radius: 14px; padding: 22px;',
        [f'<a href="{OA}/pages/{g}" style="background: #FFFFFF; border: 1px solid #E3E8EE; border-radius: 14px; padding: 22px;' for g in groups])
s = R(s, "Ombudsman Albaniya Ombudsmanı ilə görüşüb", "Azərbaycan və Albaniya Ombudsmanları əməkdaşlığın genişləndirilməsi məsələlərini müzakirə ediblər")
items = [
    (2626, "04.12.2026 · Əlilliyi olan şəxslər", "Beynəlxalq Əlilliyi olan Şəxslər Günü ilə bağlı tədbir keçirilib", "Şəki Reabilitasiya Mərkəzində Beynəlxalq Əlilliyi olan Şəxslər Günü ilə bağlı tədbir keçirilib", "04.12.2026"),
    (2627, "04.12.2026 · Beynəlxalq əməkdaşlıq", "Ombudsman Aparatında Beynəlxalq Dekolonizasiya Cəbhəsinin nümayəndə heyəti ilə görüş keçirilib", "Beynəlxalq Dekolonizasiya Cəbhəsinin nümayəndə heyəti ilə görüş", "04.12.2026"),
    (2625, "03.12.2026 · Milli Preventiv Mexanizm", "Milli Preventiv Mexanizm fəaliyyəti çərçivəsində Penitensiar Xidmətin 7 saylı cəzaçəkmə müəssisəsinə başçəkmə keçirilib", "Penitensiar Xidmətin 7 saylı cəzaçəkmə müəssisəsinə baxış", "03.12.2026 · Milli Preventiv Mexanizm"),
    (2624, "02.12.2026 · Beynəlxalq əməkdaşlıq", "Ombudsman Səbinə Əliyeva AOA-nın 30 illiyinə həsr olunmuş Beynəlxalq Sammitdə və İdarə Heyətinin 27-ci iclasında iştirak edib", "Honq-Konqda Asiya Ombudsman Assosiasiyasının 30 illik sammitində iştirak", "02.12.2026"),
    (2623, "01.12.2026 · Beynəlxalq əməkdaşlıq", "Azərbaycan və Honkonq ombudsmanları arasında Anlaşma Memorandumu imzalanıb", "Honq-Konq ombudsmanları ilə Anlaşma Memorandumu imzalanıb", "01.12.2026"),
]
for nid, meta, title, old_title, old_meta in items:
    s = R(s, f'<span style="font-size: 13px; color: #5A6778">{old_meta}</span><span style="font-size: 16px; font-weight: 600; line-height: 1.45; color: #0B2545">{old_title}</span>',
          f'<span style="font-size: 13px; color: #5A6778">{meta}</span><span style="font-size: 16px; font-weight: 600; line-height: 1.45; color: #0B2545">{title}</span>')
s = seq(s, '<a href="#" style="display: flex; flex-direction: column; gap: 6px; padding: 18px 0',
        [f'<a href="{news(i[0])}" style="display: flex; flex-direction: column; gap: 6px; padding: 18px 0' for i in items])
mand = ["category/news/9", "pages/167", "pages/13", "pages/41"]
s = seq(s, '<a href="#" style="background: #0B2545; color: #FFFFFF; border-radius: 14px; padding: 26px;',
        [f'<a href="{OA}/{m}" style="background: #0B2545; color: #FFFFFF; border-radius: 14px; padding: 26px;' for m in mand])
regions = ["", "?region=ganja", "?region=sheki", "?region=masalli", "?region=guba", "?region=karabakh", "?region=nakhchivan"]
s = seq(s, '<a href="#" style="border: 1px solid #E3E8EE; border-radius: 12px; padding: 16px;',
        [f'<a href="{OA}/elaqe{r}" style="border: 1px solid #E3E8EE; border-radius: 12px; padding: 16px;' for r in regions])
s = R(s, ">Naxçıvan MR<", ">Naxçıvan regional mərkəzi<")
docs = ["pages/165", "pages/165", "pages/165", "pages/165", "pages/170"]
s = seq(s, '<a href="#" style="display: flex; justify-content: space-between; align-items: center; padding: 18px 4px;',
        [f'<a href="{OA}/{d}" style="display: flex; justify-content: space-between; align-items: center; padding: 18px 4px;' for d in docs])
partners = ["https://www.ohchr.org", "https://ganhri.org", "https://ennhri.org", "https://www.theioi.org", "https://www.asianombudsman.com", "#"]
s = seq(s, '<a href="#" style="color: #4A5565">', [f'<a href="{p}" style="color: #4A5565">' for p in partners])
s = R(s, '<a href="#" style="display: flex; gap: 14px; align-items: center; padding: 14px; border-radius: 12px; background: #F3F6F9">\n<span style="width: 42px; height: 42px; border-radius: 10px; background: #E1EEF5; display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#005A82" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect',
      '<a href="https://www.e-gov.az" style="display: flex; gap: 14px; align-items: center; padding: 14px; border-radius: 12px; background: #F3F6F9">\n<span style="width: 42px; height: 42px; border-radius: 10px; background: #E1EEF5; display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#005A82" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect')
s = s.replace('<a href="#">Fəaliyyət</a>', f'<a href="{OA}/pages/41">Fəaliyyət</a>').replace('<a href="#">Sənədlər</a>', f'<a href="{OA}/pages/165">Sənədlər</a>').replace('<a href="#">Regional mərkəzlər</a>', '<a href="Elaqe.dc.html">Regional mərkəzlər</a>')
s = s.replace('<a href="#" style="color: #DCE6F2">Canlı yayım</a>', f'<a href="{OA}/live" style="color: #DCE6F2">Canlı yayım</a>')
# keep the header on one row at 1440px (the canvas wrapped the buttons to a second line)
s = R(s, 'padding: 18px 24px; display: flex; flex-wrap: wrap; gap: 16px 32px;', 'padding: 18px 24px; display: flex; flex-wrap: wrap; gap: 16px 24px;')
s = R(s, 'display: flex; flex-wrap: wrap; gap: 4px 26px; align-items: center;', 'display: flex; flex-wrap: wrap; gap: 4px 22px; align-items: center;')
save("Main", s)

# ---------------------------------------------------------------- Haqqında
s = common(load("Haqqinda"))
s = R(s, "4 noyabr 2026-cı ildə Azərbaycan Respublikasının İnsan Hüquqları üzrə Müvəkkili (Ombudsman) seçilib.",
      "29 noyabr 2019-cu ildə Milli Məclis tərəfindən Azərbaycan Respublikasının İnsan Hüquqları üzrə Müvəkkili (Ombudsman) seçilmiş, 3 noyabr 2026-cı ildə Prezident İlham Əliyevin təqdim etdiyi üç namizəd sırasından mütləq səs çoxluğu ilə yenidən bu vəzifəyə seçilmişdir. Asiya Ombudsmanlar Assosiasiyasının vitse-prezidenti, İƏT Ombudsmanlar Assosiasiyasının İdarə Heyətinin üzvüdür.")
s = R(s, "[BİOQRAFİYA — təhsil, peşə fəaliyyəti və təltiflər rəsmi mənbədən əlavə edilməlidir]",
      "1980-ci ildə Bakıda anadan olub. Bakı Dövlət Universitetinin Hüquq fakültəsini bakalavr və magistr (Dövlət hüququ) pillələrində fərqlənmə diplomu ilə bitirib, Prezident yanında Dövlət İdarəçilik Akademiyasında Beynəlxalq münasibətlər ixtisası üzrə təhsil alıb. 2000-ci ildən Konstitusiya Məhkəməsində çalışıb, 2015-ci ildən Aparat rəhbərinin müavini olub. “Dövlət qulluğunda fərqlənmə” medalı və digər dövlət təltiflərinə layiq görülüb.")
s = R(s, '<a href="#" style="padding: 13px 22px; border-radius: 10px; border: 1px solid #C5CFDA;', f'<a href="{OA}/biography" style="padding: 13px 22px; border-radius: 10px; border: 1px solid #C5CFDA;')
s = R(s, '<a href="#" style="padding: 10px 16px; border-radius: 999px; background: #FFFFFF; border: 1px solid #D5DCE4; font-size: 14px; font-weight: 600">Yaranma tarixi</a>',
      f'<a href="{OA}/pages/1" style="padding: 10px 16px; border-radius: 999px; background: #FFFFFF; border: 1px solid #D5DCE4; font-size: 14px; font-weight: 600">Yaranma tarixi</a>')
s = seq(s, '<a href="#" style="display: flex; gap: 16px; align-items: center; padding: 18px 4px;',
        [f'<a href="{OA}/pages/5" style="display: flex; gap: 16px; align-items: center; padding: 18px 4px;'] * 3)
s = R(s, '<a href="#" style="font-weight: 600; font-size: 15px; color: #005A82; padding-top: 8px">', f'<a href="{OA}/staff" style="font-weight: 600; font-size: 15px; color: #005A82; padding-top: 8px">')
s = s.replace('<a href="#">Fəaliyyət</a>', f'<a href="{OA}/pages/41">Fəaliyyət</a>').replace('<a href="#">Sənədlər</a>', f'<a href="{OA}/pages/165">Sənədlər</a>')
save("Haqqinda", s)

# ---------------------------------------------------------------- Xəbərlər
s = common(load("Xeberler"))
cards = [
    ("Xeber.dc.html", "04.12.2026 · Beynəlxalq əməkdaşlıq", "Azərbaycan və Albaniya Ombudsmanları əməkdaşlığın genişləndirilməsi məsələlərini müzakirə ediblər"),
    (news(2627), "04.12.2026 · Beynəlxalq əməkdaşlıq", "Ombudsman Aparatında Beynəlxalq Dekolonizasiya Cəbhəsinin nümayəndə heyəti ilə görüş keçirilib"),
    (news(2626), "04.12.2026 · Əlilliyi olan şəxslər", "Beynəlxalq Əlilliyi olan Şəxslər Günü ilə bağlı tədbir keçirilib"),
    (news(2625), "03.12.2026 · Milli Preventiv Mexanizm", "Milli Preventiv Mexanizm fəaliyyəti çərçivəsində Penitensiar Xidmətin 7 saylı cəzaçəkmə müəssisəsinə başçəkmə keçirilib"),
    (news(2624), "02.12.2026 · Beynəlxalq əməkdaşlıq", "Ombudsman Səbinə Əliyeva AOA-nın 30 illiyinə həsr olunmuş Beynəlxalq Sammitdə və İdarə Heyətinin 27-ci iclasında iştirak edib"),
    (news(2623), "01.12.2026 · Beynəlxalq əməkdaşlıq", "Azərbaycan və Honkonq ombudsmanları arasında Anlaşma Memorandumu imzalanıb"),
    (news(2622), "30.11.2026 · Hüquqi maarifləndirmə", "Gəncədə 1 Dekabr - Ümumdünya QİÇS-lə Mübarizə Günü münasibətilə maarifləndirici tədbir keçirilib"),
    (news(2621), "27.11.2026 · Milli Preventiv Mexanizm", "Ombudsmanın Milli Preventiv Mexanizm fəaliyyəti çərçivəsində regionlarda yerləşən psixiatriya müəssisələrinə başçəkmələr həyata keçirilib"),
    (news(2620), "26.11.2026 · Hüquqların müdafiəsi", "Ombudsmanın təklifləri də nəzərə alınmaqla şəkərli diabet xəstəliyinə tutulmuş şəxslərin tibbi təminatı təkmilləşdirilib"),
]
pat = re.compile(r'<a href="Xeber\.dc\.html" style="display: flex; flex-direction: column; gap: 12px">(<div [^>]*>.*?</div>)<span style="font-size: 13px; font-weight: 600; color: #005A82">[^<]*</span><span style="font-size: 18px; font-weight: 700; line-height: 1.4">[^<]*</span></a>')
found = pat.findall(s)
assert len(found) == 9, len(found)
it = iter(cards)
s = pat.sub(lambda m: (lambda c: f'<a href="{c[0]}" style="display: flex; flex-direction: column; gap: 12px">{m.group(1)}<span style="font-size: 13px; font-weight: 600; color: #005A82">{c[1]}</span><span style="font-size: 18px; font-weight: 700; line-height: 1.4">{c[2]}</span></a>')(next(it)), s)
s = s.replace('<a href="#">Fəaliyyət</a>', f'<a href="{OA}/pages/41">Fəaliyyət</a>').replace('<a href="#">Sənədlər</a>', f'<a href="{OA}/pages/165">Sənədlər</a>')
s = R(s, 'aria-label="Növbəti səhifə" style=', 'aria-label="Növbəti səhifə" style=')
s = seq(s, '<a href="#" style="width: 44px; height: 44px; border-radius: 10px; border: 1px solid #D5DCE4; display: flex; align-items: center; justify-content: center; font-weight: 600">',
        [f'<a href="{OA}/news?page={p}" style="width: 44px; height: 44px; border-radius: 10px; border: 1px solid #D5DCE4; display: flex; align-items: center; justify-content: center; font-weight: 600">' for p in (2, 3)])
save("Xeberler", s)

# ---------------------------------------------------------------- Xəbər
s = common(load("Xeber"))
s = R(s, "01.12.2026 · Beynəlxalq əməkdaşlıq</span>", "04.12.2026 · Beynəlxalq əməkdaşlıq</span>")
s = R(s, "Honq-Konq ombudsmanları ilə Anlaşma Memorandumu imzalanıb</h1>", "Azərbaycan və Albaniya Ombudsmanları əməkdaşlığın genişləndirilməsi məsələlərini müzakirə ediblər</h1>")
s = R(s, "[GİRİŞ — xəbərin qısa xülasəsi]",
      "Asiya Ombudsmanlar Assosiasiyasının 30 illik yubileyinə həsr olunmuş Beynəlxalq Sammit çərçivəsində Azərbaycan Respublikasının İnsan Hüquqları üzrə Müvəkkili (Ombudsman) Səbinə Əliyeva ilə Albaniya Respublikasının Ombudsmanı, Aralıq dənizi Ombudsmanları Assosiasiyasının prezidenti Endrit Shabani arasında görüş keçirilib.")
s = R(s, "[XƏBƏR MƏTNİ — 1-ci abzas]",
      "Görüşdə iki ölkənin ombudsman təsisatları arasında əməkdaşlığın genişləndirilməsi, insan hüquqlarının müdafiəsi sahəsində təcrübə mübadiləsi və birgə təşəbbüslərin həyata keçirilməsi məsələləri müzakirə olunub. Həmçinin Azərbaycanın Aralıq dənizi Ombudsmanları Assosiasiyasına üzvlük perspektivləri ətrafında fikir mübadiləsi aparılıb.")
s = R(s, "[XƏBƏR MƏTNİ — 2-ci abzas]",
      "Səbinə Əliyeva Azərbaycanda insan hüquq və azadlıqlarının müdafiəsi istiqamətində həyata keçirilən islahatlar, Ombudsman təsisatının fəaliyyəti və mandatı çərçivəsində görülən işlər barədə məlumat verib. Albaniya Respublikasının Ombudsmanı Endrit Shabani ölkəmizdə insan hüquqlarının müdafiəsi sahəsində həyata keçirilən islahatları yüksək qiymətləndirib, iki təsisat arasında əməkdaşlığın inkişafında maraqlı olduğunu bildirib.")
# drop the 3-photo strip (no photos to show yet)
s = re.sub(r'<div style="display: grid; grid-template-columns: repeat\(3, minmax\(0, 1fr\)\); gap: 12px">.*?</div>\n</div>\n', "", s, count=1, flags=re.S)
share = ["https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fombudsman.az%2Faz%2Fnews%2F2628",
         "https://x.com/intent/post?url=https%3A%2F%2Fombudsman.az%2Faz%2Fnews%2F2628",
         "https://t.me/share/url?url=https%3A%2F%2Fombudsman.az%2Faz%2Fnews%2F2628",
         "https://wa.me/?text=https%3A%2F%2Fombudsman.az%2Faz%2Fnews%2F2628"]
s = seq(s, '<a href="#" style="padding: 10px 16px; border: 1px solid #D5DCE4; border-radius: 10px; font-size: 14px; font-weight: 600">',
        [f'<a href="{u}" style="padding: 10px 16px; border: 1px solid #D5DCE4; border-radius: 10px; font-size: 14px; font-weight: 600">' for u in share])
other = [(2627, "04.12.2026", "Ombudsman Aparatında Beynəlxalq Dekolonizasiya Cəbhəsinin nümayəndə heyəti ilə görüş keçirilib", "02.12.2026", "Asiya Ombudsman Assosiasiyasının 30 illik sammitində iştirak"),
         (2626, "04.12.2026", "Beynəlxalq Əlilliyi olan Şəxslər Günü ilə bağlı tədbir keçirilib", "03.12.2026", "Penitensiar Xidmətin 7 saylı cəzaçəkmə müəssisəsinə baxış"),
         (2625, "03.12.2026", "Milli Preventiv Mexanizm fəaliyyəti çərçivəsində Penitensiar Xidmətin 7 saylı cəzaçəkmə müəssisəsinə başçəkmə keçirilib", "04.12.2026", "Ombudsman Albaniya Ombudsmanı ilə görüşüb")]
for nid, d, t, od, ot in other:
    s = R(s, f'<a href="#" style="display: flex; flex-direction: column; gap: 6px; padding-bottom: 18px; border-bottom: 1px solid #E3E8EE"><span style="font-size: 13px; color: #5A6778">{od}</span><span style="font-size: 16px; font-weight: 600; line-height: 1.45">{ot}</span></a>',
          f'<a href="{news(nid)}" style="display: flex; flex-direction: column; gap: 6px; padding-bottom: 18px; border-bottom: 1px solid #E3E8EE"><span style="font-size: 13px; color: #5A6778">{d}</span><span style="font-size: 16px; font-weight: 600; line-height: 1.45">{t}</span></a>')
s = s.replace('<a href="#">Fəaliyyət</a>', f'<a href="{OA}/pages/41">Fəaliyyət</a>').replace('<a href="#">Sənədlər</a>', f'<a href="{OA}/pages/165">Sənədlər</a>')
save("Xeber", s)

# ---------------------------------------------------------------- Əlaqə
s = common(load("Elaqe"))
s = R(s, '<a href="#" style="font-size: 17px; font-weight: 700">ombudsman@ombudsman.az</a><a href="#" style="font-size: 17px; font-weight: 700">apparat@ombudsman.az</a>',
      '<a href="mailto:ombudsman@ombudsman.az" style="font-size: 17px; font-weight: 700">ombudsman@ombudsman.az</a><a href="mailto:apparat@ombudsman.az" style="font-size: 17px; font-weight: 700">apparat@ombudsman.az</a>')
s = R(s, '<div style="aspect-ratio: 16 / 10; border-radius: 18px; background: #E6ECF2; border: 1px dashed #A9B6C4; display: flex; align-items: center; justify-content: center; color: #5A6778; font-size: 14px">[Xəritə — Hökumət evi]</div>',
      '<iframe title="Xəritə — Hökumət evi, Bakı" src="https://www.openstreetmap.org/export/embed.html?bbox=49.8455%2C40.3680%2C49.8625%2C40.3770&amp;layer=mapnik&amp;marker=40.37265%2C49.85400" loading="lazy" style="aspect-ratio: 16 / 10; width: 100%; border-radius: 18px; border: 1px solid #E3E8EE; display: block"></iframe>')
regs = [
    ("Gəncə — Qərb", "Gəncə, Heydər Əliyev meydanı, inzibati bina, 1-ci mərtəbə, AZ 2000 · (022) 266-05-65"),
    ("Şəki — Şimal-Qərb", "Şəki ASAN Xidməti, Zərifə Əliyeva küç. 104, AZ 5500 · (02424) 4-01-33"),
    ("Masallı — Cənub", "Masallı, Heydər Əliyev pr., “ASAN həyat” kompleksi, AZ 4400 · (025) 215 19 16"),
    ("Quba — Şimal", "Quba, Yusif Qasımov küç. 68, AZ 4000 · (02333) 5-15-99"),
    ("Qarabağ", "Tezliklə fəaliyyətə başlayacaq"),
    ("Naxçıvan", "Naxçıvan şəhəri, Atatürk küç. 8, AZ 7000"),
]
for name, info in regs:
    s = R(s, f'<strong style="font-size: 16px">{name}</strong><span style="font-size: 14px; color: #5A6778">[Ünvan] · [Telefon]</span>',
          f'<strong style="font-size: 16px">{name}</strong><span style="font-size: 14px; color: #5A6778; line-height: 1.5">{info}</span>')
s = s.replace('<a href="#">Fəaliyyət</a>', f'<a href="{OA}/pages/41">Fəaliyyət</a>').replace('<a href="#">Sənədlər</a>', f'<a href="{OA}/pages/165">Sənədlər</a>')
save("Elaqe", s)

# ---------------------------------------------------------------- Müraciət
s = common(load("Muraciet"))
s = R(s, "[MÜRACİƏT ŞƏRTLƏRİ — rəsmi qaydalardan əlavə edin]", "Şikayət hüququn pozulduğu gündən və ya bundan xəbər tutduğunuz gündən bir il müddətində verilir; anonim şikayətlərə və məhkəmədə baxılan işlərə baxılmır.")
s = R(s, '<a href="#" style="color: #FFFFFF; display: flex; justify-content: space-between;', '<a href="https://www.e-gov.az" style="color: #FFFFFF; display: flex; justify-content: space-between;')
s = s.replace('<a href="#">Fəaliyyət</a>', f'<a href="{OA}/pages/41">Fəaliyyət</a>').replace('<a href="#">Sənədlər</a>', f'<a href="{OA}/pages/165">Sənədlər</a>')
save("Muraciet", s)

# ---------------------------------------------------------------- Mobil
s = common(load("MobilAna"))
mitems = [(2625, "03.12.2026", "Penitensiar Xidmətin 7 saylı cəzaçəkmə müəssisəsinə baxış", "Milli Preventiv Mexanizm fəaliyyəti çərçivəsində Penitensiar Xidmətin 7 saylı cəzaçəkmə müəssisəsinə başçəkmə keçirilib"),
          (2624, "02.12.2026", "Asiya Ombudsman Assosiasiyasının 30 illik sammitində iştirak", "Ombudsman Səbinə Əliyeva AOA-nın 30 illiyinə həsr olunmuş Beynəlxalq Sammitdə iştirak edib"),
          (2623, "01.12.2026", "Honq-Konq ombudsmanları ilə Anlaşma Memorandumu imzalanıb", "Azərbaycan və Honkonq ombudsmanları arasında Anlaşma Memorandumu imzalanıb")]
for nid, d, old, new in mitems:
    s = R(s, f'<a href="#" style="display: flex; flex-direction: column; gap: 4px; padding: 14px 0; border-top: 1px solid #E3E8EE"><span style="font-size: 13px; color: #5A6778">{d}</span><span style="font-size: 15px; font-weight: 600; line-height: 1.45">{old}</span></a>',
          f'<a href="{news(nid)}" style="display: flex; flex-direction: column; gap: 4px; padding: 14px 0; border-top: 1px solid #E3E8EE"><span style="font-size: 13px; color: #5A6778">{d}</span><span style="font-size: 15px; font-weight: 600; line-height: 1.45">{new}</span></a>')
s = R(s, "Ombudsman Albaniya Ombudsmanı ilə görüşüb", "Azərbaycan və Albaniya Ombudsmanları əməkdaşlığın genişləndirilməsi məsələlərini müzakirə ediblər")
s = R(s, '<a href="#" style="display: flex; flex-direction: column; gap: 10px">', '<a href="Xeber.dc.html" style="display: flex; flex-direction: column; gap: 10px">')
s = seq(s, '<a href="#" style="border: 1px solid #E3E8EE; border-radius: 12px; padding: 14px; font-size: 14px;',
        [f'<a href="{OA}/pages/{g}" style="border: 1px solid #E3E8EE; border-radius: 12px; padding: 14px; font-size: 14px;' for g in groups])
s = seq(s, '<a href="#" style="padding: 12px 16px; border: 1px solid #D5DCE4; border-radius: 999px;',
        [f'<a href="{OA}/elaqe{r}" style="padding: 12px 16px; border: 1px solid #D5DCE4; border-radius: 999px;' for r in regions])
s = seq(s, '<a href="#" style="background: #0B2545; color: #FFFFFF; border-radius: 12px; padding: 18px;',
        [f'<a href="{OA}/{m}" style="background: #0B2545; color: #FFFFFF; border-radius: 12px; padding: 18px;' for m in mand])
s = R(s, '<a href="#" aria-label="Qaynar xətt 916"', '<a href="tel:916" aria-label="Qaynar xətt 916"')
s = R(s, '<a href="#" style="display: flex; gap: 12px; align-items: center; padding: 14px; border-radius: 12px; background: #FFFFFF"><span style="width: 40px; height: 40px; border-radius: 10px; background: #E1EEF5; display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#005A82" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect',
      '<a href="https://www.e-gov.az" style="display: flex; gap: 12px; align-items: center; padding: 14px; border-radius: 12px; background: #FFFFFF"><span style="width: 40px; height: 40px; border-radius: 10px; background: #E1EEF5; display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#005A82" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect')
save("MobilAna", s)

s = common(load("MobilMenyu"))
s = R(s, '<a href="#" style="border: 1px solid #4C6787; font-weight: 600; font-size: 16px; padding: 15px; border-radius: 10px; text-align: center">Zəng et: 916</a>',
      '<a href="tel:916" style="border: 1px solid #4C6787; font-weight: 600; font-size: 16px; padding: 15px; border-radius: 10px; text-align: center">Zəng et: 916</a>')
save("MobilMenyu", s)
save("MobilMuraciet", common(load("MobilMuraciet")))
print("content ok")
