# ContextCards

ContextCards to wielojęzyczna aplikacja edukacyjna do nauki słownictwa za pomocą fiszek i słówka dnia. Umożliwia poznawanie słów w kontekście, tworzenie własnych talii oraz śledzenie postępów w nauce.

**Wersja online:** [contextcards-five.vercel.app](https://contextcards-five.vercel.app)

**Nagranie funkcjonalności:** [link do nagrania](https://drive.google.com/file/d/1Zwu7hoMrv_LIydVcrv3U9dSfDycgGOiC/view?usp=sharing)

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

Obsługiwane języki nauki: angielski, niemiecki, hiszpański, francuski, włoski i polski. Słownictwo jest podzielone na trzy grupy poziomów (A0–A2, B1–B2, C1–C2). Angielski obejmuje także phrasal verbs, kolokacje i idiomy. Szczegóły zbiorów i filtrów: [modele danych](docs/data-model.md#3-słownictwo).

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
Jasny i ciemny motyw korzystają z tych samych zmiennych semantycznych CSS. Interfejs wykorzystuje fonty bezszeryfowe oraz krój Georgia w wybranych nagłówkach i fiszkach. Szczegóły: [system UI (ADR 0005)](docs/adr/0005-ui-system.md).

## Technologie

| Technologia | Zastosowanie i powód wyboru |
| --- | --- |
| JavaScript / JSX, React i React DOM | Komponentowy interfejs, stan i hooki. |
| React Router | Nawigacja SPA, wspólny layout i parametry tras. |
| Vite i @vitejs/plugin-react | Szybki serwer deweloperski, HMR i build produkcyjny. |
| Tailwind CSS i @tailwindcss/vite | Wspólne klasy narzędziowe uzupełnione własnym CSS. |
| Motion | Animacje obrotu i przeciągania fiszek. |
| Recharts | Wykres podsumowania rundy nauki. |
| i18next i react-i18next | Słowniki tłumaczeń i zmiana języka interfejsu. |
| Lucide React | Spójne ikony SVG. |
| Papa Parse | Odczyt i normalizacja słownictwa w CSV. |
| Oxlint | Statyczna analiza kodu. |
| Vercel | Hosting frontendu i funkcji serwerowej. |

Dokładne zależności i ich wersje znajdują się w `package.json` oraz `package-lock.json`. Projekt korzysta też z natywnych API przeglądarki, m.in. LocalStorage, Fetch i Speech Synthesis. Uzasadnienie najważniejszych wyborów: [ADR](docs/adr/README.md).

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

Informacje o dostępnych planach znajdują się na stronie [DeepL API](https://www.deepl.com/pro-api). Dostępność planu DeepL API Developer, jego aktualny limit, wymagania dotyczące konta i dopuszczalne zastosowania należy sprawdzić na stronie dostawcy. Do lokalnej konfiguracji potrzebne jest uprawnione konto z aktywnym dostępem do API.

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
├── api/                   # Funkcja serwerowa tłumaczeń
├── public/vocabulary/     # Zbiory CSV i JSON
├── src/
│   ├── components/        # Komponenty interfejsu
│   ├── constants/         # Konfiguracja języków
│   ├── context/           # Współdzielony stan React
│   ├── data/              # Słownictwo i gotowe talie
│   ├── hooks/             # Własne hooki
│   ├── layouts/           # Wspólny układ widoków
│   ├── locales/           # Słowniki PL i EN
│   ├── pages/             # Podstrony aplikacji
│   ├── services/          # API i statystyki
│   ├── styles/            # Style modułów
│   ├── main.jsx           # Punkt wejścia
│   ├── App.jsx            # Routing i lazy loading
│   ├── App.css            # Layout i style pulpitu
│   ├── i18n.js            # Konfiguracja tłumaczeń UI
│   └── index.css          # Style globalne i motywy
├── docs/                  # Dokumentacja i zrzuty
├── .env.example           # Wzór konfiguracji sekretu
├── package.json           # Zależności i polecenia npm
├── package-lock.json      # Plik blokady zależności
├── vercel.json            # Konfiguracja hostingu i routingu
├── vite.config.js         # Konfiguracja Vite
└── README.md
```

## Architektura w skrócie

React Router przełącza widoki we wspólnym `MainLayout`. Providery Context udostępniają talie, ulubione i motyw. Usługi odpowiadają za komunikację z API i zapis statystyk, a `localStorage` przechowuje dane w przeglądarce.

```mermaid
flowchart TD
  M[main.jsx] --> P[Providery Context]
  P --> A[App / Router]
  A --> L[MainLayout]
  L --> D[Dashboard]
  L --> C[CreateCard]
  L --> S[Study]
  L --> O[Pozostałe widoki]
  D --> W[DailyWordCard]
  W --> WC[DailyWordContent]
  WC --> WD[DailyWordDetails]
  C --> MS[MeaningSuggestions]
  S --> SS[StudySession]
  SS --> F[Flashcard]
  SS --> SU[StudySummary]
```

To schemat wybranych komponentów. Pełne drzewo, propsy i przykłady JSX znajdują się w [components.md](docs/components.md), a przepływy danych i routing w [architecture.md](docs/architecture.md).

## Integracje API i prywatność

FreeDictionaryAPI dostarcza dane słownikowe, WiktApi — podpowiedzi słów, a DeepL — tłumaczenia poprzez własny endpoint `POST /api/translate`. Google Translate jest dodatkowym odnośnikiem do zewnętrznego serwisu. Klucz DeepL pozostaje po stronie serwera. Dane kolekcji zapisują się lokalnie, ale tekst podpowiedzi i tłumaczeń może być przekazywany usługom zewnętrznym. Nie wpisuj danych osobowych ani poufnych informacji.

Parametry, odpowiedzi, błędy, ograniczenia i zasady korzystania opisano w [api.md](docs/api.md).

## Znane ograniczenia i dalszy rozwój

- Brak kont i synchronizacji: dane są lokalne dla przeglądarki.
- Dostępność definicji, IPA, wymowy i tłumaczeń zależy od danych, systemu oraz usług zewnętrznych. Tłumaczenia i poziomy słownictwa są orientacyjne.
- Statystyki obejmują ukończone rundy, w tym powtórki, a nie unikatowe opanowane słowa.
- Dostępność tłumaczeń zależy od konfiguracji i limitu DeepL.

Największe wyzwania techniczne dotyczyły nieaktualnych odpowiedzi przy zmianie filtrów, animowania fiszek, ochrony klucza API i routingu Vercel. Rozwiązania, scenariusze testowe oraz instrukcje rozbudowy są opisane w [development.md](docs/development.md). W przyszłości można dodać powtórki rozłożone w czasie, import i eksport talii oraz automatyczne testy.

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

Rozszerzona dokumentacja projektu znajduje się w katalogu `docs/`. [Spis dokumentacji](docs/index.md) wyjaśnia przeznaczenie poszczególnych plików. Dokumenty Markdown nie są częścią kodu uruchamianego przez aplikację:

- [Architektura i przepływ danych](docs/architecture.md)
- [Dokumentacja komponentów i przykłady JSX](docs/components.md)
- [Dokumentacja API](docs/api.md)
- [Modele danych i LocalStorage](docs/data-model.md)
- [Instrukcja rozwoju i checklista testów](docs/development.md)
- [Decyzje architektoniczne (ADR)](docs/adr/README.md)
