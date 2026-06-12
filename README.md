# Urzędnik: Misja Pieczątka

Mała przeglądarkowa platformówka o zbieraniu pieczątek do wniosku i składaniu kompletnego dokumentu w urzędowym okienku.

## Jak zagrać

Otwórz `index.html` w przeglądarce albo uruchom prosty lokalny serwer:

```bash
python3 -m http.server 4177
```

Potem wejdź na:

```text
http://127.0.0.1:4177/
```

## Sterowanie

- `A` / `D` albo strzałki: ruch
- `Spacja` albo `W`: skok
- `M`: rzut losowym biurowym fantem
- `R`: restart

Na telefonie i tablecie pojawiają się przyciski ekranowe: ruch w lewo/prawo, skok i rzut.

## Zasady

Zbierz wszystkie pieczątki na planszy, a potem dojdź do okienka, żeby złożyć część wniosku. Gra ma 3 plansze: parter, archiwum i okienko główne. Przeciwników można pokonać rzutem albo skokiem na głowę.

## Pliki

- `index.html` - struktura strony i ekran gry
- `style.css` - wygląd strony, HUD, logo i ekran startowy
- `game.js` - cała logika gry, plansze, fizyka i rysowanie na canvasie

## Publikacja na GitHub Pages

1. Utwórz nowe repozytorium na GitHubie.
2. Wrzuć do niego pliki z tego folderu.
3. W ustawieniach repozytorium włącz GitHub Pages dla gałęzi `main` i katalogu głównego.
4. Po chwili gra będzie dostępna pod adresem GitHub Pages.
