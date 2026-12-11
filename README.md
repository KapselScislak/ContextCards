# ContextCards

ContextCards to wielojęzyczna aplikacja edukacyjna do nauki słownictwa za pomocą fiszek i słówka dnia. Umożliwia poznawanie słów w kontekście, tworzenie własnych talii oraz śledzenie postępów w nauce.

**Wersja online:** [contextcards-five.vercel.app](https://contextcards-five.vercel.app)

## Funkcjonalności

- **Słówko dnia** – losowanie słownictwa na podstawie języka, grupy poziomów i rodzaju wyrażenia. Historia ogranicza powtarzanie poznanych słów, a przycisk pomijania pozwala wylosować następne.
- **Definicje i kontekst** – definicje słownikowe, przykłady użycia i zapis fonetyczny IPA, jeżeli są dostępne, oraz odtwarzanie wymowy i tłumaczenia.
- **Ulubione** – zapisywanie słów wraz z językiem, dostępnym znaczeniem, poziomem i źródłem; możliwość utworzenia z nich fiszki.
- **Moje talie** – tworzenie, zmiana nazwy i usuwanie talii; dodawanie, edycja i usuwanie fiszek. Wyszukiwanie, filtrowanie według języka oraz sortowanie talii.
- **Biblioteka** – import gotowych angielskich talii tematycznych, z ochroną przed ponownym importem tej samej talii.
- **Kreator fiszek** – podpowiedzi słów i znaczeń, ręczne wpisywanie tłumaczeń oraz walidacja wymaganych pól.
- **Nauka** – wybór talii, kierunku nauki i losowej kolejności. Obracanie fiszek, ocenianie odpowiedzi przez przyciski, przeciąganie lub klawiaturę oraz powtarzanie nieznanych fiszek.
- **Statystyki** – podsumowanie rundy z wykresem, liczba ukończonych rund, odpowiedzi i skuteczność nauki.
- **Personalizacja** – polski i angielski interfejs, jasny i ciemny motyw oraz układ dostosowany do mniejszych ekranów.
- **Trwałość danych** – talie, ulubione, historia nauki i ustawienia są przechowywane lokalnie w przeglądarce, bez konieczności zakładania konta.

### Języki i poziomy

Aplikacja obsługuje słownictwo angielskie, niemieckie, hiszpańskie, francuskie, włoskie i polskie. Zbiory obejmują 108 000 pozycji w sześciu plikach CSV (po 18 000 na język) oraz 1 011 pozycji angielskich wyrażeń w plikach JSON. Liczby oznaczają rekordy zbiorów, a nie liczbę unikatowych lematów.

| Grupa w aplikacji | Poziomy w danych |
| --- | --- |
| Podstawowy | A0–A2 |
| Średniozaawansowany | B1–B2 |
| Zaawansowany | C1–C2 |

Dla języka angielskiego można dodatkowo wybrać słowa, phrasal verbs, kolokacje lub idiomy. Nie wszystkie kombinacje poziomu i rodzaju wyrażenia są dostępne. W szczególności osobne kategorie phrasal verbs i kolokacji są wyłączone w grupie zaawansowanej ze względu na ograniczoną liczbę rekordów.

Oznaczenia poziomów są pomocnicze. A0 to kategoria przyjęta przez dostawcę danych, a nie oficjalny poziom CEFR. Angielskie poziomy korzystają z opublikowanych klasyfikacji i szacunków częstotliwości; dla pozostałych języków poziom jest przybliżeniem na podstawie częstotliwości występowania słowa.

## Zrzuty ekranu

### Pulpit i słówko dnia

![Pulpit aplikacji ContextCards](docs/screenshots/dashboard.png)

### Moje talie

![Widok kolekcji talii i fiszek](docs/screenshots/decks.png)

### Sesja nauki

![Interaktywna fiszka podczas nauki](docs/screenshots/study.png)

### Ciemny motyw

![Pulpit w ciemnym motywie](docs/screenshots/dark-mode.png)

## Stylistyka i paleta kolorów

Przy projektowaniu interfejsu korzystałem ze strony [Coolors](https://coolors.co/), która pomogła mi dobrać spójną paletę kolorów. Wybrałem stylistykę Modern Heritage, łączącą ciepłe, stonowane barwy z ciemnym grafitem. Zależało mi na spokojnym wyglądzie aplikacji edukacyjnej i wyraźnym oddzieleniu treści od elementów nawigacyjnych.

### Paleta bazowa

| Kolor | HEX | Rola w projekcie |
| --- | --- | --- |
| Miedziany | `#BE7C4D` | Akcenty, dekoracyjne krawędzie kart i logo. |
| Burgundowy | `#92140C` | Główny kolor akcji i wyróżnień w jasnym motywie. |
| Grafitowy | `#353238` | Tekst w jasnym motywie, ciemne powierzchnie oraz tło sekcji powitalnej i stopki. |
| Terakotowy | `#BE5A38` | Uzupełniający ciepły kolor palety bazowej. |
| Szarobeżowy | `#C1B4AE` | Neutralny kolor pomocniczy, m.in. tekst drugorzędny w ciemnym motywie. |

### Jasny i ciemny motyw

| Element | Jasny motyw | Ciemny motyw |
| --- | --- | --- |
| Tło aplikacji | `#EAE3DE` | `#242228` |
| Powierzchnie kart | `#FCF9F6` | `#353238` |
| Tekst główny | `#353238` | `#F3ECE7` |
| Tekst drugorzędny | `#6E625C` | `#C1B4AE` |
| Obramowania | `#D4C7BE` | `#554B49` |
| Główny kolor przycisków | `#92140C` | `#A42C22` |

Kolory interfejsu są zdefiniowane jako zmienne CSS w `src/index.css`. Tailwind CSS korzysta z tych zmiennych poprzez wspólne klasy, np. `bg-app-surface`, `text-app-text` i `bg-brand`. Zmiana atrybutu `data-theme` na elemencie głównym dokumentu pozwala przełączać motyw bez powielania stylów komponentów. W sesji nauki zieleń i pomarańcz oznaczają odpowiednio znaną fiszkę i fiszkę do powtórki.

Do tekstu interfejsu wykorzystano fonty bezszeryfowe, a w wybranych nagłówkach i fiszkach — krój szeryfowy Georgia. Delikatne obramowania, ograniczone cienie i wspólne zaokrąglenia kart pomagają zachować spójność wizualną.

## Technologie

Wersje poniżej odpowiadają zakresom zależności zapisanym w `package.json`. Dokładne wersje instalowane przez `npm ci` określa `package-lock.json`.

| Technologia | Wersja | Zastosowanie i powód wyboru |
| --- | --- | --- |
| JavaScript / JSX | ES Modules | Logika aplikacji i deklaratywny zapis komponentów. |
| React, React DOM | ^19.3.1 | Komponentowy interfejs, stan i hooki; możliwość podziału funkcji na mniejsze części. |
| React Router | ^8.5.3 | Nawigacja SPA, wspólny layout i parametry tras edycji fiszek. |
| Vite | ^8.4.0 | Serwer deweloperski z HMR i budowanie wersji produkcyjnej. |
| @vitejs/plugin-react | ^6.3.0 | Integracja JSX i React z Vite. |
| Tailwind CSS, @tailwindcss/vite | ^4.3.5 | Klasy narzędziowe oraz integracja stylów z procesem budowania; uzupełnione własnym CSS. |
| Motion | ^15.0.2 | Animowanie obrotu i przeciągania fiszek oraz płynnych przejść. |
| Recharts | ^3.11.3 | Deklaratywne tworzenie wykresu podsumowania sesji nauki. |
| react-is | ^19.3.1 | Zależność pomocnicza ekosystemu React, wykorzystywana przez biblioteki. |
| i18next | ^27.2.11 | Obsługa słowników tłumaczeń interfejsu. |
| react-i18next | ^18.0.3 | Powiązanie i18next z komponentami React przez hook `useTranslation`. |
| Lucide React | ^1.88.0 | Spójny zestaw ikon SVG w postaci komponentów. |
| Papa Parse | ^5.7.1 | Odczyt plików CSV, nagłówków i danych słownictwa. |
| Oxlint | ^1.94.0 | Statyczna analiza kodu i wykrywanie błędów. |
| @types/react, @types/react-dom | ^19.3.0 | Deklaracje typów wspomagające narzędzia edytora; projekt pozostaje w JavaScript. |
| Vercel | — | Hosting frontendu oraz funkcji serwerowej `/api/translate`. |

Aplikacja wykorzystuje również natywne mechanizmy przeglądarki: Fetch API, AbortController, Web Storage (`localStorage`) i Speech Synthesis API. Nie wymaga osobnego serwera bazy danych.

## Instalacja i uruchomienie lokalne

Poniższa instrukcja dotyczy systemów Linux i macOS (terminal Bash lub Zsh). Uruchomienie lokalne przetestowano na macOS; środowisko Linux nie zostało osobno przetestowane. Wersja online nie wymaga instalacji Node.js ani npm.

### Wymagania

- Node.js i npm; środowisko używane podczas prac: Node.js `24.21.0`, npm `11.19.0`.
- Git lub pobrana kopia repozytorium.
- Aktualna przeglądarka internetowa i połączenie z internetem do funkcji korzystających z zewnętrznych usług.
- Opcjonalnie własny, uprawniony do użycia klucz DeepL API oraz dostęp do Vercel CLI, jeśli mają działać automatyczne tłumaczenia lokalnie.

### 1. Pobranie projektu

Osoba posiadająca dostęp do repozytorium może pobrać kod poleceniami:

```bash
git clone https://github.com/KapselScislak/ContextCards.git
cd ContextCards
npm ci
```

Jeżeli repozytorium jest prywatne, GitHub wymaga wcześniejszego udostępnienia dostępu i uwierzytelnienia.

### 2. Uruchomienie samego frontendu

```bash
npm run dev
```

Następnie otwórz adres wskazany przez Vite, zwykle `http://localhost:5173`.

W tym trybie działają funkcje frontendu, natomiast zapytania do własnego endpointu tłumaczeń wymagają uruchomienia backendu. Definicje słownikowe i podpowiedzi słów korzystają z osobnych zewnętrznych usług.

### 3. Opcjonalna konfiguracja tłumaczeń

Klucz DeepL API jest potrzebny do lokalnego korzystania z automatycznych tłumaczeń. Nie jest potrzebny do uruchomienia samego frontendu ani do korzystania z wdrożonej wersji internetowej (która korzysta z konfiguracji serwera).

**Skąd uzyskać klucz?**

Informacje o dostępnych planach znajdują się na stronie [DeepL API](https://www.deepl.com/pro-api). Plan DeepL API Developer umożliwia bezpłatne testowanie API z łącznym limitem 1 000 000 znaków. Należy sprawdzić aktualne warunki planu, wymagania dotyczące konta oraz dopuszczalny sposób wykorzystania usługi.

Osoba posiadająca uprawnione konto z aktywnym planem API znajdzie klucz w ustawieniach konta DeepL: **Account → API Keys & Limits** (Konto → Klucze API i limity). Szczegółową instrukcję pobrania klucza opisuje [centrum pomocy DeepL](https://support.deepl.com/hc/pl/articles/360020695820-Klucz-API-dla-API-DeepL). Pozostałe usługi słownikowe w aktualnej konfiguracji projektu nie wymagają ustawiania dodatkowych kluczy.

**Konfiguracja projektu**

Jeśli plik `.env.local` jeszcze nie istnieje, skopiuj wzór konfiguracji w katalogu głównym projektu. Nie nadpisuj istniejącego pliku z kluczem.

```bash
cp .env.example .env.local
```

Otwórz `.env.local` w edytorze i wklej własny klucz po znaku `=`. Poniższa wartość jest wyłącznie przykładowym symbolem zastępczym:

```dotenv
DEEPL_API_KEY=TWÓJ_KLUCZ_API
```

Wartość należy uzupełnić własnym kluczem wyłącznie w lokalnym pliku. Korzystanie z usługi musi być zgodne z warunkami posiadanego konta. Nie umieszczaj klucza w plikach `src/`, w adresach URL ani w repozytorium; nie dodawaj do nazwy prefiksu `VITE_`.

### 4. Uruchomienie frontendu z backendem

```bash
(set -a; source .env.local && npx vercel@latest dev --local)
```

Polecenie wczytuje zmienne środowiskowe w podpowłoce i uruchamia lokalny serwer Vercel Dev.

Otwórz adres podany w terminalu, zwykle `http://localhost:3000`. To tryb używany do testowania endpointu `POST /api/translate`. Serwer zatrzymasz skrótem `Ctrl+C`.

### 5. Kontrola jakości i build

```bash
npm run lint
npm run build
npm run preview
```

- `lint` – analiza kodu przez Oxlint.
- `build` – przygotowanie statycznego frontendu w katalogu `dist/`.
- `preview` – lokalny podgląd zbudowanego frontendu; nie zastępuje serwera funkcji Vercel.

## Struktura projektu

```text
ContextCards/
├── api/
│   └── translate.js           # Funkcja serwerowa obsługująca DeepL
├── public/
│   └── vocabulary/            # Sześć plików CSV i trzy pliki JSON
├── src/
│   ├── components/            # Komponenty współdzielone
│   │   ├── dashboard/         # Filtry, treść i szczegóły słówka dnia
│   │   ├── decks/             # Sekcje talii i karty fiszek
│   │   └── study/             # Sesja, fiszka i podsumowanie nauki
│   ├── constants/             # Obsługiwane języki i ustawienia językowe
│   ├── context/               # Stan talii, ulubionych i motywu
│   ├── data/                  # Wczytywanie słownictwa i gotowe talie
│   ├── hooks/                 # Własne hooki, np. podpowiedzi słów
│   ├── layouts/               # Wspólny układ podstron
│   ├── locales/               # Tłumaczenia PL i EN
│   ├── pages/                 # Widoki dostępne przez router
│   ├── services/              # Integracje API i statystyki
│   ├── styles/                # Arkusze stylów modułów aplikacji
│   ├── App.jsx                # Definicje tras i lazy loading
│   ├── App.css                # Layout i style pulpitu
│   ├── i18n.js                # Konfiguracja internacjonalizacji
│   ├── index.css              # Zmienne kolorów i style globalne
│   └── main.jsx               # Punkt wejścia i providery
├── docs/                      # Dokumentacja i zrzuty ekranu
├── .env.example               # Wzór zmiennej środowiskowej
├── package.json               # Zależności i polecenia npm
├── package-lock.json          # Dokładne wersje zależności
├── vercel.json                # Konfiguracja wdrożenia i routingu SPA
├── vite.config.js             # Konfiguracja Vite
└── README.md
```

## Architektura w skrócie

Aplikacja jest podzielona na widoki, komponenty, konteksty i warstwę usług. `main.jsx` inicjalizuje React, router i providery, a `App.jsx` definiuje trasy oraz wykorzystuje `lazy` i `Suspense` do odroczonego ładowania podstron. `MainLayout` zapewnia wspólną nawigację i stopkę.

Poniższy diagram przedstawia najważniejsze zależności między komponentami i widokami. Nie jest pełną listą wszystkich komponentów ani drzewem DOM. Niektóre węzły grupują kilka powiązanych elementów.

```mermaid
flowchart TD
    Main[main.jsx] --> Providers[ThemeProvider / FavoritesProvider / DecksProvider]
    Providers --> App[App.jsx + React Router]
    App --> Layout[MainLayout]
    Layout --> Sidebar[SideBar]
    Sidebar --> Switchers[LanguageSwitcher / ThemeSwitcher]
    Layout --> Footer[Footer]
    Layout --> Dashboard[Dashboard]
    Layout --> Favorites[Favorites]
    Layout --> Decks[Decks]
    Layout --> Library[Library]
    Layout --> Editor[CreateCard]
    Layout --> Study[Study]
    Layout --> Statistics[Statistics]
    Layout --> NotFound[NotFound]
    Dashboard --> Settings[DailyWordCard]
    Settings --> Content[DailyWordContent]
    Content --> Details[DailyWordDetails]
    Decks --> DeckSection
    DeckSection --> DeckCard
    Editor --> MeaningSuggestions
    Study --> Session[StudySession]
    Session --> Flashcard
    Session --> Summary[StudySummary]
    Details --> Shared[WordTranslation / TranslatableText / FavoriteButton / PronunciationButton / CreateCardLink]
    Favorites --> Shared
```

Współdzielony `PageHeader` służy do prezentacji nagłówków podstron. Szczegółowe powiązania pozostałych komponentów i ich interfejsy zostaną opisane w dokumentacji technicznej.

### Przepływ danych i usługi

```mermaid
flowchart LR
    Content[DailyWordContent] --> Vocabulary[dailyWords.js]
    Vocabulary --> Files[CSV / JSON]
    Vocabulary --> Storage[(localStorage)]
    Details[DailyWordDetails] --> Dictionary[dictionaryApi.js]
    Dictionary --> DictionaryAPI[FreeDictionaryAPI]
    Editor[CreateCard] --> Hook[useWordSuggestions]
    Hook --> Suggestions[suggestionsApi.js]
    Suggestions --> WiktApi
    Editor --> Meanings[MeaningSuggestions / meaningSuggestionsApi.js]
    Meanings --> Translation[translationApi.js]
    Text[TranslatableText] --> Translation
    Translation --> Backend[POST /api/translate]
    Backend --> DeepL[DeepL API]
    Providers[Providery React Context] --> Storage
    Session[StudySession] --> Stats[studyStats.js]
    Statistics[Statistics] --> Stats
    Stats --> Storage
```

Diagram przepływu danych upraszcza zależności pośrednie i pokazuje kierunek wywołań lub dostępu do danych.

`DailyWordCard` przechowuje preferencje filtrów, `DailyWordContent` odpowiada za pobieranie i wybór słownictwa, a `DailyWordDetails` przedstawia informacje o wybranym słowie. Taki podział ogranicza liczbę odpowiedzialności pojedynczego komponentu. W trybie nauki `StudySession` zarządza przebiegiem rundy, `Flashcard` odpowiada za interakcję, a `StudySummary` wyświetla wynik.

### Przykład wykorzystania komponentu

`DailyWordContent` otrzymuje ustawienia od komponentu nadrzędnego:

```jsx
<DailyWordContent
  key={`${language}:${level}:${type}`}
  language={language}
  level={level}
  type={type}
/>
```

Zmiana `key` powoduje ponowne zamontowanie komponentu i wyzerowanie jego lokalnego stanu, dzięki czemu po zmianie filtrów nie pozostają wyniki poprzedniego zapytania. W efekcie pobierającym dane `AbortController` pozwala anulować nieaktualne żądanie.

## Najważniejsze decyzje i problemy techniczne

| Problem | Rozwiązanie |
| --- | --- |
| Wspólny stan talii i ulubionych na wielu podstronach | React Context i zapis danych w `localStorage`, bez osobnej bazy danych. |
| Bezpieczne użycie klucza tłumaczeń | Własna funkcja serwerowa zamiast wywołań DeepL bezpośrednio z przeglądarki. |
| Zmiana filtrów podczas pobierania słownictwa | `AbortController`, odpowiednie zależności efektu oraz ponowne montowanie komponentu po zmianie klucza. |
| Płynne przeciąganie i obracanie fiszek | Motion, osobny komponent fiszki i blokada ponownej odpowiedzi podczas animacji. |
| Odświeżanie tras SPA po wdrożeniu | Reguła w `vercel.json` kieruje trasy interfejsu do `index.html`, pomijając API i zasoby statyczne. |
| Konflikt routingu z lokalnymi modułami Vite | Wyłączenie ścieżek źródłowych i wewnętrznych modułów Vite z reguły przekierowania. |

## Usługi zewnętrzne i prywatność

| Usługa | Zastosowanie |
| --- | --- |
| [FreeDictionaryAPI.com](https://freedictionaryapi.com/) | Pobieranie definicji, wymowy IPA, przykładów i dostępnych tłumaczeń słownikowych (GET). |
| [WiktApi](https://wiktapi.dev/) | Wyszukiwanie podpowiedzi słów (GET). |
| [DeepL API](https://developers.deepl.com/) | Automatyczne tłumaczenie za pośrednictwem własnego backendu (POST). |
| [Google Translate](https://translate.google.com/) | Opcjonalny link do samodzielnego sprawdzenia tłumaczenia w zewnętrznym serwisie. |

Talie, ulubione, statystyki i preferencje są przechowywane w pamięci lokalnej przeglądarki. Tekst używany w podpowiedziach lub tłumaczeniach jest jednak przesyłany do właściwych usług zewnętrznych. Nie należy wpisywać danych osobowych ani poufnych informacji. Plan DeepL API Developer nie dopuszcza przetwarzania danych osobowych; dostawca może przechowywać przesłane treści. Komunikat w formularzu nie stanowi technicznej gwarancji zgodności, a publiczny endpoint wymaga odpowiedniej kontroli dostępu i ochrony limitu. Informacje o planach i warunkach: [DeepL API plans](https://support.deepl.com/hc/en-us/articles/360021200939-DeepL-API-plans), [warunki DeepL, sekcje 3.3 i 8.3](https://www.deepl.com/en/pro-license).

Backend sprawdza metodę HTTP, języki i długość tekstu (maksymalnie 2000 znaków), obsługuje błędy zewnętrznej usługi oraz limit czasu żądania. Klucz jest pobierany ze zmiennej środowiskowej po stronie serwera. Dostępność funkcji tłumaczenia zależy od konfiguracji i limitu konta DeepL.

## Znane ograniczenia

- Dane nie synchronizują się między urządzeniami ani przeglądarkami. Usunięcie danych witryny może usunąć zapisane fiszki i historię nauki.
- Definicje, zapis IPA i przykłady nie są dostępne dla wszystkich słów. Tłumaczenia maszynowe mogą być niedokładne lub nie uwzględniać kontekstu.
- Wymowa zależy od głosów dostępnych w przeglądarce i systemie operacyjnym.
- Poziomy przypisane na podstawie częstotliwości są orientacyjne i nie stanowią oceny kompetencji językowych użytkownika.
- Starsze ulubione zapisane przed dodaniem pola `level` mogą nie mieć oznaczenia poziomu.
- Statystyki obejmują ukończone rundy; powtarzane fiszki są zliczane ponownie. Nie jest to licznik unikatowych opanowanych słów.
- Zewnętrzne API wymagają połączenia z internetem i mają własne limity oraz warunki dostępności. Plan DeepL API Developer ma łączny, nieodnawialny limit 1 000 000 znaków.
- Wersja szkolna nie jest pełnym systemem powtórek rozłożonych w czasie (SRS), nie ma kont użytkowników ani serwerowej bazy danych.

## Testowanie

W projekcie wykorzystywane są statyczna analiza kodu (`npm run lint`), build produkcyjny (`npm run build`) oraz ręczne testy funkcjonalne i responsywności. Zakres kontroli obejmuje:

- tworzenie, edytowanie i usuwanie talii oraz fiszek;
- słówko dnia, filtry, ulubione i import biblioteki;
- naukę, zmianę kierunku, skróty klawiaturowe i podsumowanie rundy;
- utrzymywanie danych po odświeżeniu strony;
- oba języki interfejsu i oba motywy;
- nawigację klawiaturą i układ na różnych szerokościach ekranu;
- błędy usług zewnętrznych i bezpośrednie otwieranie tras SPA w wersji wdrożonej.

## Możliwości rozwoju

- Powtórki rozłożone w czasie z harmonogramem dostosowanym do wyników.
- Import i eksport własnych talii oraz kopie zapasowe danych.
- Dodatkowe języki i rozszerzenie biblioteki gotowych talii.
- Rozbudowane statystyki nauki w czasie.
- Automatyczne testy jednostkowe, integracyjne i end-to-end.
- Opcjonalne konta i synchronizacja, z uwzględnieniem prywatności danych.

## Źródła danych i licencje

### LingvoBerry

Listy słownictwa: [LingvoBerry open frequency word lists](https://lingvoberry.com/wordlists), autor: [LingvoBerry](https://lingvoberry.com/), licencja [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

W projekcie wykorzystano dane dla sześciu języków. Pobrane listy połączono w osobny plik CSV dla każdego języka, zachowując poziomy i informacje o źródłach. Zmodyfikowane zbiory pozostają objęte CC BY-SA 4.0. Szczegóły metodyki oraz licencji materiałów bazowych opisano na stronie dostawcy. Źródła bazowe:

- [wordfreq](https://github.com/rspeer/wordfreq) – Apache-2.0;
- [FrequencyWords](https://github.com/hermitdave/FrequencyWords), Hermit Dave, OpenSubtitles 2018 – CC BY-SA 4.0;
- [CEFR-J Wordlist](https://www.cefr-j.org/), wersja 1.5, Yukio Tono / Tono Laboratory, Tokyo University of Foreign Studies – warunki oryginalnego zbioru, wymagane cytowanie;
- [Octanove Vocabulary Profile](https://github.com/openlanguageprofiles/olp-en-cefrj) – CC BY-SA 4.0 dla profilu Octanove; warunki poszczególnych zbiorów mogą się różnić.

### EnglishCue

Dane angielskich wyrażeń: [EnglishCue](https://englishcue.app/datasets), licencja [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/):

- [English phrasal verbs dataset](https://englishcue.app/datasets/english-phrasal-verbs)
- [English collocations dataset](https://englishcue.app/datasets/english-collocations)
- [English idioms dataset](https://englishcue.app/datasets/english-idioms)

Pliki JSON są odczytywane i przekształcane do wspólnego modelu słownictwa podczas działania aplikacji.

### Wiktionary i usługi słownikowe

Definicje i pozostałe dane słownikowe pochodzą z [Wiktionary](https://en.wiktionary.org/) za pośrednictwem [FreeDictionaryAPI.com](https://freedictionaryapi.com/). Treści są udostępniane na zasadach [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); obowiązują informacje o źródle i licencji podane w odpowiedzi API. Podpowiedzi słów korzystają z [WiktApi](https://wiktapi.dev/about), którego dane pochodzą z Wiktionary za pośrednictwem Kaikki.

Automatyczne tłumaczenia dostarcza [DeepL](https://www.deepl.com/). Warunki tej usługi są niezależne od licencji zbiorów słownictwa.

Licencje zewnętrznych danych i bibliotek nie oznaczają automatycznie nadania takiej samej licencji kodowi aplikacji.

## Dokumentacja techniczna

Rozszerzona dokumentacja projektu jest przygotowywana w katalogu `docs/`: architektura, komponenty, modele danych, API, instrukcja rozwoju i decyzje architektoniczne (ADR).

<!-- Po dodaniu dokumentacji uzupełnij odnośniki do istniejących plików docs/ oraz link lub ścieżkę do nagrania demonstracyjnego. -->
