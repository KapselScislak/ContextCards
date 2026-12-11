# ADR 0004 – Lokalne zbiory i słownictwo w kontekście

**Status:** przyjęta. **Zakres:** dane i funkcjonalności.

## Kontekst

Słówko dnia wymaga dużej puli kandydatów, wyboru języka i poziomu oraz unikania powtórek. Definicje i IPA nie zawsze są dostępne w listach częstotliwości. Najważniejszy proces użytkownika to przejście od poznania słowa do utworzenia fiszki i nauki.

## Decyzja

CSV i JSON są statycznymi zasobami, normalizowanymi przez `dailyWords.js`. Algorytm wybiera niewidziane słowo, zapisuje historię i pozwala je pominąć. Definicje wyrażeń z JSON są używane bez dodatkowego żądania, a szczegóły pojedynczych słów pobiera FreeDictionaryAPI. Brak osobnego widoku słownika; funkcje słownikowe działają w słówku dnia i formularzu. Zaawansowane osobne kategorie phrasal verbs i kolokacji są wyłączone w UI. Moduł słówka dnia jest rozdzielony na ustawienia, pobranie danych i szczegóły.

## Alternatywy

- Losowanie całkowicie przez zewnętrzne API: mniejsze zasoby lokalne, lecz większa zależność od sieci, limitów i możliwości filtrowania dostawcy.
- Przechowywanie całej bazy definicji w aplikacji: większe zasoby, obowiązki licencyjne i aktualizacyjne.
- Osobny pełny słownik: większy zakres interfejsu, niezależny od tworzenia i nauki fiszek.

## Konsekwencje

Pula słów i wybór są kontrolowane lokalnie; definicje są pobierane tylko w razie potrzeby. Pliki mają koszt transferu i parsowania. Poziomy dostawców mają charakter pomocniczy. Historia nie rozróżnia tego samego słowa w różnych typach, a jej rozmiar rośnie. `all` nadal uwzględnia wszystkie angielskie kategorie, nawet gdy część osobnych opcji jest wyłączona. Dane wymagają zachowania źródeł i licencji; szczegóły w README.

**Powiązany kod:** `src/data/dailyWords.js`, `src/components/dashboard/`, `src/services/dictionaryApi.js`, `src/App.jsx`.
