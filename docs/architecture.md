# Architektura ContextCards

[README projektu](../README.md) · [Komponenty](components.md) · [Modele danych](data-model.md) · [API](api.md)

## 1. Podział odpowiedzialności

ContextCards jest aplikacją SPA w React. Frontend działa w przeglądarce, a jedyna własna funkcja serwerowa obsługuje tłumaczenia DeepL. Nie ma serwera bazy danych ani systemu kont użytkowników. Kod podzielono według odpowiedzialności, a nie według rodzaju każdej pojedynczej funkcji.

| Warstwa | Pliki | Odpowiedzialność |
| --- | --- | --- |
| Punkt wejścia | `src/main.jsx`, `src/App.jsx` | Montowanie React, providery, router i leniwe ładowanie widoków. |
| Layout | `src/layouts/MainLayout.jsx` | Nawigacja, miejsce na bieżący widok (`Outlet`) i stopka. |
| Widoki | `src/pages/` | Łączenie komponentów i obsługa konkretnych przypadków użycia. |
| Komponenty | `src/components/` | Elementy wielokrotnego użytku i moduły pulpitu, kolekcji oraz nauki. |
| Stan współdzielony | `src/context/` | Talie, ulubione i motyw; odczyt i zapis LocalStorage. |
| Logika i dane | `src/data/`, `src/hooks/`, `src/services/` | Normalizacja słownictwa, losowanie, podpowiedzi, integracje i statystyki. |
| Wygląd i język | `src/index.css`, `src/App.css`, `src/styles/`, `src/locales/`, `src/i18n.js` | Zmienne motywów, responsywność i tłumaczenia interfejsu. |
| Backend | `api/translate.js` | Walidacja żądania, odczyt sekretu, komunikacja z DeepL. |

## 2. Inicjalizacja i trasy

```mermaid
flowchart TD
  M[main.jsx] --> SM[StrictMode]
  SM --> BR[BrowserRouter]
  BR --> TP[ThemeProvider]
  TP --> FP[FavoritesProvider]
  FP --> DP[DecksProvider]
  DP --> A[App: Suspense i Routes]
  A --> L[MainLayout]
  L --> S[SideBar]
  L --> O[Outlet]
  L --> F[Footer]
  O --> D[Dashboard]
  O --> FV[Favorites]
  O --> DE[Decks]
  O --> LI[Library]
  O --> C[CreateCard]
  O --> ST[Study]
  O --> STS[Statistics]
  O --> NF[NotFound]
```

| Ścieżka | Widok | Przeznaczenie |
| --- | --- | --- |
| `/` | Dashboard | Pulpit, liczniki, słówko dnia. |
| `/favorites` | Favorites | Zapisane słowa pogrupowane według języka. |
| `/decks` | Decks | Własne talie, wyszukiwanie, filtrowanie i sortowanie. |
| `/library` | Library | Import gotowych talii. |
| `/cards/new` | CreateCard | Formularz tworzenia fiszki. |
| `/decks/:deckId/cards/:cardId/edit` | CreateCard | Ten sam formularz w trybie edycji. |
| `/study` | Study | Konfiguracja i prowadzenie sesji. |
| `/statistics` | Statistics | Zbiorcze statystyki. |
| `*` | NotFound | Nieznana ścieżka. |

`Dashboard` jest importowany bezpośrednio, pozostałe siedem widoków przez `lazy`. `Suspense` wyświetla komunikat oczekiwania na moduł. Nie jest to obsługa błędów pobierania modułu (Error Boundary nie występuje w analizowanym kodzie). `vercel.json` kieruje ścieżki SPA do `index.html`, wyłączając ścieżki API, zasoby i ścieżki zawierające kropkę. Dzięki temu wejście na trasę bezpośrednio z adresu URL nie wymaga osobnego pliku HTML dla każdej strony.

## 3. Przepływ danych

```mermaid
flowchart LR
  U[Użytkownik] --> UI[Widoki i komponenty]
  UI -->|akcje| CT[Providery React]
  CT -->|stan| UI
  CT -->|zapis i odczyt| LS[(LocalStorage)]
  UI --> DW[dailyWords.js]
  DW --> FILES[CSV i JSON]
  DW --> LS
  UI --> SS[studyStats.js]
  SS --> LS
  UI --> DS[dictionaryApi.js]
  DS --> FD[FreeDictionaryAPI]
  UI --> H[useWordSuggestions]
  H --> WS[suggestionsApi.js]
  WS --> WK[WiktApi]
  UI --> TS[translationApi.js]
  UI --> MS[meaningSuggestionsApi.js]
  MS --> TS
  TS --> API[POST /api/translate]
  API --> DL[DeepL API]
```

Propsy przekazują dane w dół drzewa, a funkcje zwrotne przekazują decyzję użytkownika do właściciela stanu. Providery zapewniają wspólne dane wielu widokom bez ręcznego przekazywania ich przez layout. Stan formularzy i animacji pozostaje lokalny. Nie ma bezpośredniego połączenia backendu z LocalStorage.

### Przypadek A: słówko dnia

1. `DailyWordCard` odczytuje ustawienia, normalizuje niedostępne kombinacje i przekazuje `language`, `level`, `type` do `DailyWordContent`. Zmiana klucza komponentu powoduje ponowne zamontowanie.
2. `DailyWordContent` uruchamia efekt pobierający `loadVocabulary`; `AbortController` przerywa pobieranie przy zmianie ustawień lub opuszczeniu widoku.
3. `dailyWords.js` normalizuje CSV (Papa Parse) i JSON, filtruje grupy poziomów, wybiera słowo z historii lub losuje nieznane. Zapisuje identyfikator w historii.
4. `DailyWordDetails` korzysta z gotowej definicji wyrażenia lub pobiera ją przez `searchWord`. Flaga `active` chroni przed zapisaniem spóźnionego wyniku do nieaktualnego komponentu.
5. Użytkownik może odsłuchać wymowę, tłumaczyć tekst, zapisać słowo w ulubionych, przejść do kreatora lub pominąć słowo.

### Przypadek B: tworzenie fiszki

```mermaid
sequenceDiagram
  actor U as Użytkownik
  participant C as CreateCard
  participant H as useWordSuggestions
  participant W as WiktApi
  participant T as MeaningSuggestions / translationApi
  participant A as /api/translate
  participant D as DeepL
  participant P as DecksProvider
  participant L as LocalStorage
  U->>C: Wpisuje słowo
  C->>H: query, language, enabled
  H->>W: GET po 350 ms
  W-->>H: Lista podpowiedzi
  H-->>C: Maks. 7 słów
  U->>C: Otwiera podpowiedzi znaczeń
  C->>T: word, language
  T->>A: POST text, from, to
  A->>D: POST z sekretem serwera
  D-->>A: Tłumaczenie
  A-->>T: translation
  T-->>C: Wybrane znaczenie przez onSelect
  U->>C: Zapis formularza
  C->>P: addCard / createDeck / updateCard
  P->>L: JSON po zmianie stanu
```

Tłumaczenie jest opcjonalne: użytkownik może ręcznie wpisać znaczenie. `CreateCardLink` przekazuje dane przez `location.state`, a edycja wykorzystuje parametry ścieżki i wyszukuje fiszkę w talii.

### Przypadek C: sesja nauki

`Study` wybiera niepustą talię i przygotowuje kopię kart (opcjonalnie tasowanie Fishera–Yatesa). `StudySession` przechowuje listę kart rundy, odpowiedzi i stan obrotu. `Flashcard` odpowiada za gesty, klawiaturę i animację, po czym wywołuje `onAnswer(known)`. Ostatnia odpowiedź zapisuje rundę przez `saveStudyRound`; `roundSaved` zabezpiecza przed powtórnym zapisem. `StudySummary` pokazuje wynik i pozwala powtórzyć nieznane karty lub całą sesję. `Statistics` odczytuje historię po zamontowaniu i agreguje wyniki.

## 4. Mechanizmy React użyte w projekcie

| Mechanizm | Przykład | Powód |
| --- | --- | --- |
| `useState` | `CreateCard`, `Decks`, `StudySession` | Zmiany formularza, filtrów i przebiegu rundy. |
| `useEffect` | Providery, `DailyWordContent`, `useWordSuggestions` | Synchronizacja z pamięcią przeglądarki, pobieranie, sprzątanie efektów. |
| Context / `useContext` | `useDecks`, `useFavorites`, `useTheme` | Dostęp do wspólnego stanu i akcji. |
| `useRef` | `roundSaved`, `leavingRef`, `animationRef` | Zachowanie wartości między renderami bez renderowania. |
| `useCallback` | `Flashcard.chooseAnswer` | Funkcja używana przez efekt nasłuchujący klawiatury; zależności zawierają aktualny callback rodzica. |
| Własny hook | `useWordSuggestions` | Oddzielenie logiki asynchronicznych podpowiedzi. |
| `lazy` / `Suspense` | `App.jsx` | Ładowanie widoków na żądanie. |
| `key` | `DailyWordContent`, `DailyWordDetails`, `Flashcard` | Reset lokalnego stanu po zmianie tożsamości elementu. |

Listy są przekształcane za pomocą `map`, `filter`, `reduce` i `some`. Stan kolekcji jest aktualizowany niemutowalnie przez funkcje aktualizujące. Filtrowanie i sortowanie są obliczane z aktualnego stanu, nie przechowywane jako druga kopia kolekcji.

## 5. Wygląd i dostępność

`index.css` zawiera tokeny palety Modern Heritage oraz wariant `:root[data-theme="dark"]`, a `@theme inline` mapuje je na klasy Tailwind. `ThemeProvider` ustawia `document.documentElement.dataset.theme`; i18next zapisuje język i zmienia atrybut `lang`. Style modułów pozostają w plikach CSS. Układ na małych ekranach zmienia się z bocznej nawigacji na pionową nawigację nad treścią. Komponenty wykorzystują etykiety, natywne przyciski, `aria-pressed`, `role="status"`, `role="alert"` i preferencję ograniczenia animacji. Nie przeprowadzono w ramach tej dokumentacji audytu zgodności z WCAG.

## 6. Granice rozwiązania

- Dane są lokalne dla originu przeglądarki; nie ma synchronizacji kont ani automatycznego eksportu.
- Zewnętrzne definicje i tłumaczenia zależą od sieci i odpowiedzi usług. Cache tłumaczeń jest w pamięci, nie na serwerze.
- Wymowa zależy od głosów przeglądarki i systemu; definicje, IPA oraz przykłady nie są dostępne dla każdego słowa. Tłumaczenia maszynowe mogą pomijać kontekst.
- Wersja szkolna nie jest pełnym systemem powtórek rozłożonych w czasie (SRS).
- Weryfikacja schematów zapisanych danych jest częściowa; nie ma wersjonowanych migracji.
- Dokumentacja powstała z aktualnego archiwum kodu; nie obejmowało ono plików słownictwa, konfiguracji konta Vercel ani pełnego środowiska budowania. Nie stanowi potwierdzenia testu produkcji.
