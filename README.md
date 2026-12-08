# CoRelate

Static website for CoRelate, Niki’s psychology-based consultation and coaching practice. Budapest and online. English and Hungarian. Adults 18+.

The site is plain HTML, CSS and a small script. It can be hosted as files. There is no build step and no backend.

## Run it locally

From this folder:

```bash
python3 -m http.server 43123
```

Open [http://127.0.0.1:43123](http://127.0.0.1:43123). The Hungarian home page is [http://127.0.0.1:43123/hu/](http://127.0.0.1:43123/hu/).

Use a local server. Root-relative links (`/css/site.css`, `/hu/`) do not work if you open `index.html` as a file.

## Deploy

Upload the folder to any static host (Netlify, Cloudflare Pages, GitHub Pages, S3, nginx). The site root must be the folder that contains `index.html`, so `/` is English and `/hu/` is Hungarian.

Before the site is treated as live, replace every placeholder in the next section. Search the project for `corelate.example`.

## Placeholders

These are intentional. They are not real practice details.

| Placeholder | Where | Replace with |
| --- | --- | --- |
| `https://corelate.example` | Canonical URLs, Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD | The real domain, including `https://` |
| `hello@corelate.example` | Home pages (mailto links and the booking form), privacy, imprint | Niki’s real enquiry address. Search the whole folder. The form reads `data-email` on the `<form>`. |
| Booking calendar | `#calendar-embed` on both home pages | The embed snippet from the scheduler (Cal.com, Google Calendar appointment schedule, or similar). Leave the mailto fallback. |
| Portrait | The `.portrait-frame` block in both home pages | A photograph Niki has the rights to. Suggested markup is below. |
| Privacy notice | `privacy.html`, `hu/privacy.html` | A finished notice once the controller, retention and any calendar provider are known. Both pages are labelled as drafts. |
| Imprint | `imprint.html`, `hu/imprint.html` | Legal name, address, company or sole-trader number, tax number, hosting provider. Both pages are labelled as drafts. |
| `assets/og.png` | Open Graph image | Fine to keep. Update the alt text if the portrait or name changes. |
| One-to-one fee only | Service cards and the trust strip | **25,000 HUF per hour** is the only confirmed price. Relational consultation and coaching say “Price on request” / “Ár egyeztetés szerint”. |

### Portrait swap

Replace the inside of `.portrait-frame` (and remove `role="img"`) with:

```html
<img class="portrait-img" src="/assets/niki-portrait.jpg" width="800" height="1000" alt="Niki, who offers psychology-based consultation and coaching in Budapest and online.">
```

Put the file at `assets/niki-portrait.jpg`. Do the same on `hu/index.html` with Hungarian alt text, for example: `Niki, aki Budapesten és online tart pszichológián alapuló konzultációt és coachingot.`

### Calendar swap

Replace the contents of `<div class="calendar-slot" id="calendar-embed">` with the provider’s embed. Keep a visible email link underneath. The short form does not post to a server. It opens the visitor’s email app (`mailto:`). If JavaScript is off, the form’s own `action="mailto:…"` is the fallback, and the address is also written out as a link.

### Domain swap

After the domain is real, update:

- `<link rel="canonical">` and `hreflang` on every page
- `og:url` and `og:image`
- the JSON-LD `url` and `image`
- `sitemap.xml` and the Sitemap line in `robots.txt`

## Section order

Both home pages use this order:

1. Header, with a Book button that stays visible on mobile
2. Hero: who, what, where, and the next step, with a portrait slot
3. Trust strip
4. Is this for you, including who it is not for
5. Services, with the confirmed fee or “Price on request”, and a button on each card
6. How it works
7. About and approach
8. Booking, centred on the free 15-minute discovery call
9. FAQ
10. Closing call to action
11. Crisis / not-an-emergency notice
12. Footer, with privacy and imprint

## What this site will and will not say

- Niki holds an MSc in Psychology from Erasmus University Rotterdam. The page says that.
- The work is psychology-based consultation and coaching for adults 18+. It is not described as clinical therapy.
- The site does not say “licensed therapist”, does not claim a registration, and does not use a clinical job title.
- No testimonials, review counts, or outcome statistics.
- The only published price is 25,000 HUF per hour for one-to-one consultation.
- The exclusions “under 100 IQ” and “under minimum wage” are not published.
- The long private account of family history is not published. The about text uses the shorter public version Niki approved for the site, plus the line already on the prototype.

## Open questions

These need a human answer before the legal pages, the fee list, or the biography can be treated as final.

1. **Public name.** The site says Niki, which is what she asked to display. The imprint still needs a legal name.
2. **Data controller.** Who is the GDPR controller: Niki as a sole trader, a company, or someone else? What address and email go in the privacy notice and the imprint?
3. **Company details.** Sole proprietorship or company, registration number, tax number, and whether a phone number is public.
4. **Domain and email.** Which domain, and which mailbox replaces `hello@corelate.example`?
5. **International fee.** The interview notes mention 100 GBP (about 45,000 HUF) for international one-to-one work. A later project note still asks for that to be confirmed. It is not published. Is 25,000 HUF per hour the fee for every one-to-one hour, including clients outside Hungary?
6. **Other fees.** What should relational consultation (90 minutes) and coaching cost, and is there a package price?
7. **Groups, workshops, retreats.** The interview table also mentioned these. They are not on the site, because the current service set is one-to-one, relational, and coaching. Should any of them launch?
8. **London.** Sessions are described as Budapest and online. Occasional London was mentioned in the interview and is not on the site. Should it be?
9. **Portrait.** Which photograph, and confirmation that Niki owns the rights and wants it public.
10. **Training list.** The page lists MSc in Psychology (Erasmus University Rotterdam), Psychology BA and the interpersonal and intercultural psychology MA (Károli Gáspár University), and solution-focused brief coaching (SolutionSurfers). Please confirm the MA was completed and which years, if any, should be printed. Further somatic training is mentioned only in general. Haptonomy, Integrative Core Dynamics, and somatic sexology are not named. Say if any of those should be public, and whether any are still in progress.
11. **Diploma wording.** The diploma supplement in the discovery notes says Master of Science in Psychology (International Master of Psychology). An education list also says “Clinical Psychology MSc”. The site follows the diploma line and does not say clinical. Confirm that.
12. **Recognition in Hungary.** The Dutch degree was described as not yet naturalised in Hungary. The site does not claim a Hungarian registration. Confirm the public wording still feels accurate.
13. **“Psychologist”.** The about heading is Niki’s own sentence: “I became a psychologist because I wanted to understand.” Schema.org does not add a licensed or clinical title. Confirm this is the wording she wants.
14. **Testimonials.** She said some exist. None were supplied, so none are published. Send approved quotes and the consent for each.
15. **Supervision.** She said she receives supervision occasionally, and did not clearly agree to say so in public. It is not on the site.
16. **Crisis lines.** The page points to 112, to 116 123 in Hungary, and to findahelpline.com. Confirm these are the lines she wants named.
17. **Calendar and payments.** Which scheduler, which video link (Google Meet is what she named), and which payment route (Revolut, Wise, PayPal were mentioned). None of these are connected.
18. **Free-call rules to show.** Weekday evenings 16:00–20:00 Central European Time, 15 minutes, one rebooking. Say if the public hours should be narrower.
19. **First-session discount.** A possible discount for booking the first paid session immediately was mentioned and is not advertised.
20. **Hosting provider name** for the imprint, once the host is chosen.

## New Hungarian for review

Existing Hungarian from the prototype is reused where the meaning is the same (hero lines, service descriptions, approach steps, the public about paragraph, the pull quote). The strings below are new, or they shorten an existing sentence. Please correct any that do not sound like Niki.

**Price wording, changed on purpose**

- Was: “Magyarországon 25 000 Ft-tól · nemzetközi díjazás egyeztetés szerint.”
- Now: “25 000 Ft” / “óránként.” The “from” and the unpublished international rate were removed.
- “Ár egyeztetés szerint” is the short stand-in for the longer line about confirming the fee after the free call.

**Interface**

- Ugrás a tartalomhoz
- Menü
- Neked
- Szolgáltatások
- Folyamat
- Foglalás
- Szolgáltatások és díjak
- Pszichológián alapuló konzultáció és coaching felnőtteknek, akik mélyebben szeretnék érteni önmagukat, és tisztábban, gondosabban kapcsolódni másokhoz.
- Az ülések Budapesten és online zajlanak, magyarul vagy angolul. A következő lépés egy ingyenes, 15 perces bemutatkozó beszélgetés.
- Pszichológia MSc · a portré később kerül ide
- Röviden
- Képzés
- Egyéni díj
- óránként
- Első lépés
- Ingyenes 15 perc
- Google Meet, hétköznap este
- Keret
- Csak 18 év felett
- Nem klinikai terápia
- Neked szól?
- Egy tér, ahol valóban találkozunk, nem egy sablon.
- Ez a munka illhet hozzád, ha
- Visszatér egy gondolkodási, érzési vagy döntési minta, és szeretnéd megérteni.
- Képes vagy vinni a dolgaidat, és mégis kell egy hely, ahol valaki valóban jelen van.
- A közelség, a határok vagy az intimitás többet visz el, mint amennyit kellene.
- Az önkritika, vagy a szexualitással kapcsolatos szégyen, sok helyet foglal.
- Támogatóbb kapcsolatot szeretnél azokkal a részeiddel, amelyek korán formálódtak.
- Készen állsz elindulni anélkül, hogy minden válasz a kezedben lenne.
- Más támogatás illik jobban, ha
- 18 év alatti vagy.
- Sürgősségi vagy krízishelyzetben van szükséged segítségre.
- Klinikai terápiát, diagnózist vagy pszichiátriai kivizsgálást keresel.
- Olyan rögzített programot szeretnél, amely mindenkinek ugyanaz.
- Az egyéni díj rögzített. A többi díj a bemutatkozó beszélgetésen dől el.
- Díj
- Hogyan működik
- Nincs megvásárolandó program. Egy rövid beszélgetéssel kezdünk, és csak akkor megyünk tovább, ha a munka illik.
- Foglalj egy ingyenes beszélgetést
- 15 perces bemutatkozó beszélgetés egy hétköznap este, Google Meeten.
- Megnézzük, illik-e
- Elmondod, mi hozott ide. Niki elmondja, hogyan dolgozik. Együtt döntitek el, hogy továbbmentek-e.
- Megállapodunk a keretekben
- Ha mindketten folytatni szeretnétek, megállapodtok a szolgáltatásban, a díjban és a következő alkalomban. A fizetés a fizetős ülés előtt történik.
- Elkezdjük
- Az ülések online vagy Budapesten zajlanak, magyarul vagy angolul, gyakran hetente vagy kéthetente. Az első fizetős alkalom az illeszkedésről, a szándékokról és a várt eredményről szól.
- Azért tanultam pszichológiát, mert érteni akartam. Azért maradtam ebben a munkában, mert szeretem látni, amikor valaki felismer egy mintát, tágítja, amit érezni és kimondani tud, és ezt beviszi a hétköznapjaiba és a kapcsolataiba.
- Pszichológiai képzettségre, coachingra, valamint testi és kapcsolati nézőpontokra támaszkodom. A cél nem az, hogy megmondjam, kivé válj. Az, hogy a növekedés, a kapcsolódás és a változás elérhetőbb legyen, a te tempódban.
- Pszichológia BA
- Károli Gáspár Egyetem, Budapest
- Interperszonális és interkulturális pszichológia MA
- Megoldásközpontú brief coaching
- A további képzések között testi, szomatikus módszerek is vannak. Niki nem végez klinikai terápiát, nem állít fel diagnózist, és nem nyújt sürgősségi ellátást. Ezen az oldalon nem hivatkozik szakmai regisztrációra.
- Foglalj egy ingyenes bemutatkozó beszélgetést.
- Tizenöt perc, Google Meeten. Nem ülés, nem diagnózis, és nem krízissegítség. Arról szól, mire van szükséged, hogyan dolgozik Niki, és hogy szeretnél-e továbbmenni.
- Hossz
- Forma
- Időpont
- Hétköznap este, 16:00–20:00
- Utána
- Szolgáltatás és díj, ha folytatjátok
- Naptár
- Válassz időpontot
- Ide kerül a naptár. Addig e-mailben lehet időpontot kérni az ingyenes 15 perces beszélgetésre, és Niki küld egy időpontot.
- Vagy írj közvetlenül a … címre.
- Írj egy rövid üzenetet
- Név
- Nyelv
- Válassz
- Magyar
- Angol
- Mindegy
- Még nincs preferenciám
- Személyesen Budapesten
- Mi érdekel
- Még nem tudom
- Egyéni konzultáció
- Kapcsolati konzultáció
- Miben szeretnél segítséget
- Egy-két mondat elég. Kérlek, ne írj részletes kórtörténetet.
- Elmúltam 18 éves.
- Tudom, hogy ez nem sürgősségi ellátás.
- Megnyitom az e-mailt
- Megnyílik az e-mail alkalmazásod a piszkozattal. Ha nem, írj a hello@corelate.example címre. A weboldal nem tárolja az üzenetet.
- Kérdések, mielőtt beszélünk.
- Gyakorlati válaszok. Ha a tiéd nincs itt, hozd el a beszélgetésre.
- Mi történik az ingyenes beszélgetésen?
- Hol zajlanak az ülések, és milyen nyelven?
- Mennyibe kerül?
- Milyen gyakran találkozunk?
- Mi a különbség a konzultáció és a coaching között?
- Mi a lemondás rendje?
- Bizalmas?
- Kinek nem való ez?
- And the paragraph answers under those eight questions in `hu/index.html`.
- Ha készen állsz
- Kezdd tizenöt perccel.
- Egy ingyenes bemutatkozó beszélgetés Google Meeten, hogy lásd, ez-e a megfelelő támogatás. Nincs megvásárolandó program, és nincs fiók.
- Ha most azonnali segítség kell
- A crisis paragraph in `hu/index.html` (112, 116 123, findahelpline.com).
- Ezen az oldalon
- A praxis
- 18 éven felüli felnőtteknek.
- Nem klinikai és nem sürgősségi ellátás.
- Adatvédelem
- Impresszum
- The full text of `hu/privacy.html` and `hu/imprint.html`.

## Fonts

Inter and Fraunces are self-hosted (SIL Open Font License). See `fonts/OFL.txt` and `fonts/NOTICE.txt`. Fraunces is the display serif. Inter is the body text. Both include Latin Extended so Hungarian accents are covered.

## Files

- `index.html` — English home
- `hu/index.html` — Hungarian home
- `privacy.html`, `hu/privacy.html` — draft privacy notices
- `imprint.html`, `hu/imprint.html` — draft imprint / impresszum
- `css/site.css`, `js/site.js`
- `fonts/` — woff2 files
- `favicon.svg`, `favicon.ico`, `assets/favicon-32.png`, `assets/apple-touch-icon.png`, `assets/og.png`
- `sitemap.xml`, `robots.txt`, `site.webmanifest`
