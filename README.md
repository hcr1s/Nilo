# Nilo

**A géped. A te világod.**

Magyar nyelvű, reszponzív freemium szoftver-webshop, oktatási projekthez. Öt fiktív Windows alkalmazás (Desktop, Control, Performance, Audio, Connect) és a Nilo Plus csomag.

## Futtatás

Nyisd meg az index.html fájlt egy modern böngészőben, vagy futtasd a projekt mappájában: `python -m http.server 8000`, majd nyisd meg a http://localhost:8000 címet. Nincs telepítendő függőség, build vagy külső API.

## Funkciók

- Interaktív asztali előnézet, színpaletta és minimalista mód.
- Termékszűrés és keresés, ingyenes/prémium funkciók.
- Havi és éves előfizetések, automatikus árkalkuláció, 20% éves kedvezmény.
- Kosár, demó pénztár, helyi előfizetés-kezelés és ingyenes könyvtár.
- Gyakori kérdések, kapcsolatfelvételi demó, feltételek és adatvédelem.

## Közzététel

GitHub Pages: Settings → Pages → Deploy from a branch → main / (root), ha a repository csomagja és láthatósága ezt támogatja. A projekt statikus és más tárhelyre is feltölthető.

## Korlátok

Ez egy statikus frontend-demó, nem valódi kereskedelmi szolgáltatás. Nincs szerveroldali fiók, fizetés, licenckezelés, számlázás, üzenetküldés vagy letölthető program. A kosár és a demó fiók adatai helyben tárolódnak, ne adj meg valós személyes vagy fizetési adatokat. Éles induláshoz backend, hitelesítés, jogosultságkezelés, fizetési integráció, termékcsomagok és ellenőrzött jogi dokumentumok szükségesek.

## Ellenőrzés

1. Szűrj és keress alkalmazásokat.
2. Próbáld ki az asztali témákat és a minimalista módot.
3. Adj hozzá egy ingyenes alkalmazást; ellenőrizd a Fiókom felületet.
4. Válassz havi és éves csomagot, ellenőrizd az árakat.
5. Adj Plus csomagot a kosárhoz; a különálló csomagok törlődnek.
6. Végezz demó rendelést, majd kapcsold ki a megújulást.
7. Frissítsd az oldalt; a helyi adatok megmaradnak.
8. Próbáld ki a mobil navigációt és az adat-visszaállítást.
