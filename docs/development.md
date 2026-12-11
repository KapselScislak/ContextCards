# Rozwijanie i utrzymywanie projektu

[README projektu](../README.md) · [Architektura](architecture.md) · [Komponenty](components.md) · [ADR](adr/README.md)

## 1. Środowisko pracy

Instrukcja uruchomienia na macOS i Linuxie, wersje narzędzi oraz opcjonalna konfiguracja DeepL znajdują się w [README](../README.md#instalacja-i-uruchomienie-lokalne). Nie trzeba uruchamiać funkcji serwerowej, aby pracować nad wyglądem, kolekcjami czy mechanizmem nauki. Do sprawdzania automatycznych tłumaczeń potrzebny jest lokalny Vercel Dev lub odpowiednio skonfigurowane wdrożenie. Nie umieszczaj klucza API w kodzie frontendu ani w Git.

| Polecenie | Zastosowanie |
| --- | --- |
| `npm ci` | Instalacja zależności na podstawie pliku blokady. |
| `npm run dev` | Frontend z HMR. |
| `npm run lint` | Analiza kodu Oxlint. |
| `npm run build` | Budowanie do `dist/`. |
| `npm run preview` | Podgląd zbudowanego frontendu, bez własnego API. |

## 2. Przykład rozbudowy: dodanie nowej podstrony

Poniższy przykład jest propozycją rozszerzenia, nie funkcją istniejącą w projekcie. Pokazuje, jak dodać prosty widok informacji o aplikacji bez modyfikowania pozostałych modułów.

1. Utwórz `src/pages/About.jsx`:

```jsx
import { useTranslation } from "react-i18next";
import PageHeader from "../components/PageHeader";

export default function About() {
  const { t } = useTranslation();
  return (
    <PageHeader
      title={t("about.title")}
      description={t("about.description")}
    />
  );
}
```

2. W `src/App.jsx` dodaj obok pozostałych deklaracji `lazy`:

```jsx
const About = lazy(() => import("./pages/About"));
```

3. W trasach wewnątrz `MainLayout` dodaj `<Route path="about" element={<About />} />` przed trasą `*`.
4. W obu słownikach `src/locales/pl.json` i `en.json` dodaj obiekt `about` z `title` oraz `description`, a także klucz `navigation.about`. Wartości dopasuj do odpowiedniego języka. Zachowaj prawidłowy JSON.
5. W `SideBar.jsx` dodaj wpis z `path: "/about"`, ikoną (np. `Info` importowanym z `lucide-react`) i kluczem tłumaczenia zgodnie ze strukturą istniejącej tablicy. Jeśli widok ma być także w stopce, uzupełnij jej tablicę odnośników.
6. Sprawdź nawigację, odświeżenie `/about`, oba języki, oba motywy i widok mobilny. Uruchom lint i build.

## 3. Dodanie gotowej talii

Najmniej inwazyjne rozszerzenie biblioteki to dodanie elementu do tablicy `LIBRARY_DECKS` w `src/data/libraryDecks.js`:

```js
{
  id: "travel-english",
  name: "Travel English",
  language: "en",
  level: "A1–A2",
  category: "everyday",
  cards: [
    { word: "ticket", meaning: "bilet" },
    { word: "station", meaning: "stacja" },
    { word: "luggage", meaning: "bagaż" },
  ],
}
```

Id wzorca musi być unikatowe i stabilne. `Library` sam renderuje listę oraz uzupełnia język kart, a `DecksProvider` generuje ich id podczas importu. Dla nowej kategorii można dopisać ikonę w `CATEGORY_ICONS` w `Library.jsx`; bez niej działa ikona domyślna. Sprawdź import, blokadę ponownego importu, edycję i sesję nauki. Zmiana wzorca nie aktualizuje już zaimportowanych kopii.

## 4. Dodanie języka nauki lub interfejsu

Język nauki i język interfejsu są niezależne. Aby rozszerzyć języki nauki:

- Uzupełnij `SUPPORTED_LANGUAGES` w `src/constants/language.js` o kod i locale.
- Dodaj tłumaczenie nazwy w `locales/pl.json` i `locales/en.json` w sekcji `languages`.
- Dodaj odpowiedni CSV do `public/vocabulary/`, zachowując format odczytywany przez `dailyWords.js`, informację o pochodzeniu oraz warunki licencji.
- Sprawdź wsparcie słowników, wymowy i DeepL. Jeśli usługa tłumaczenia obsługuje nowy język, dopiero wtedy dostosuj listę dozwolonych kodów w `api/translate.js` oraz mapowanie kodów dostawcy. Nie zakładaj zgodności kodów różnych API.
- Przetestuj wszystkie grupy poziomów, brak wyników oraz tworzenie fiszki i ulubione.

Rozszerzenie języka interfejsu wymaga dodatkowego słownika, rejestracji zasobu w `i18n.js`, zmiany walidacji zapisanego języka i `supportedLngs`, rozbudowy `LanguageSwitcher` oraz przeglądu `getTargetLanguage`. Obecna funkcja zakłada tylko PL i EN. Nie wystarczy dopisać pliku JSON.

## 5. Zmiana wyglądu i zachowania komponentów

- Kolor globalny: zmień token w `src/index.css` w jasnym i ciemnym wariancie, zamiast wpisywać osobne wartości HEX w każdym JSX. Sprawdź kontrast tekstu, stan focus i hover. Paleta bazowa i Coolors są opisane w README.
- Układ podstron: `src/App.css` i `MainLayout`; style kolekcji w `collections.css`, formularza w `deck-editor.css`, nauki w `study.css`, stopki w `footer.css`, słówka dnia w `daily-word.css`.
- Gest nauki: `Flashcard.jsx` zawiera `SWIPE_THRESHOLD` i animacje. Zmiana kierunku gestu wymaga także aktualizacji klawiatury, przycisków i tłumaczeń instrukcji, aby interakcje pozostały spójne.
- Nowa akcja kolekcji: dodaj niemutowalną operację do providera i udostępnij ją w `value`. W komponencie korzystaj z `useDecks()` lub `useFavorites()`; nie zapisuj samodzielnie drugiej wersji tych samych danych do LocalStorage.

## 6. Problemy napotkane w projekcie i przyjęte rozwiązania

| Problem | Rozwiązanie widoczne w kodzie / konfiguracji |
| --- | --- |
| Duży moduł słówka dnia | Rozdzielenie ustawień, pobierania i szczegółów na trzy komponenty. |
| Powtarzanie słów i powrót na pulpit | Historia `seen` i `current`, klucz filtrów oraz lokalna data. |
| Nieaktualna odpowiedź podczas szybkiego wpisywania | Debounce, `AbortController` i porównanie klucza zapytania w `useWordSuggestions`. |
| Brak danych słownikowych lub powolna sieć | Stany oczekiwania, błędów i braku danych; timeouty w usługach słownika i tłumaczenia. |
| Ujawnienie klucza we frontendzie | Funkcja Vercel korzysta z sekretu serwera; frontend wywołuje własną ścieżkę. |
| Powtarzające się tłumaczenia | Cache obietnic z usuwaniem nieudanych żądań. |
| Konflikt routingu SPA z modułami Vite / API | Rewrite wyłącza API, ścieżki zasobów i adresy zawierające kropkę. |
| Obrót fiszki i powtórne ocenienie | Dwie nakładające się strony, `backfaceVisibility`, blokada `leavingRef`, czyszczenie animacji i listenera. |
| Podwójny import talii | `libraryId` w providerze oraz sprawdzenie wcześniejszych kopii w `Library`. |

Opis dotyczy przyjętych mechanizmów, nie gwarantuje braku wszystkich błędów.

## 7. Checklista regresji przed publikacją

Poniższe punkty są scenariuszami do wykonania, a nie deklaracją zaliczonych testów.

| Obszar | Czynność i oczekiwany efekt |
| --- | --- |
| Routing | Otwórz każdą trasę z nawigacji, odśwież bezpośrednio `/decks` i `/study`; nieznana ścieżka pokazuje NotFound. |
| Słówko dnia | Zmień język i poziom, pomiń słowo, odśwież; wybór utrzymuje się dla danej kombinacji w tym dniu. Sprawdź stan ładowania i wyłączone typy. |
| Słownik | Sprawdź definicję, wymowę, przykład i IPA tam, gdzie dane są dostępne; brak danych nie powinien niszczyć widoku. |
| Ulubione | Dodaj i usuń wpis, odśwież, przejdź do kreatora, sprawdź zachowanie źródła i poziomu. |
| Kolekcja | Utwórz talię, zmień nazwę, dodaj/edytuj/usuń fiszkę, sprawdź filtrowanie i wszystkie opcje sortowania. |
| Formularz | Wyślij puste pola i pustą nazwę nowej talii; sprawdź komunikaty. Wpisz szybko kilka zapytań i zweryfikuj aktualność podpowiedzi. |
| Tłumaczenia | Wywołaj tłumaczenie przykładowego słowa, ukryj i pokaż ponownie, wybierz podpowiedź w kreatorze; w trybie bez backendu nadal wpisz znaczenie ręcznie. |
| Biblioteka | Zaimportuj jedną talię dwa razy; tylko pierwsza operacja tworzy kopię. |
| Nauka | Rozpocznij sesję w obu kierunkach, obróć fiszkę, użyj strzałek/przycisków/gestu. Sprawdź zakończenie, powtórkę i wyjście przed końcem. |
| Statystyki | Porównaj zmianę liczników po ukończonej rundzie; nieukończona nie powinna dodać rekordu. Odśwież stronę. |
| UI | Zmień język i motyw, odśwież. Sprawdź szerokość mobilną, brak poziomego przewijania i obsługę klawiatury. |
| Wdrożenie | Sprawdź produkcję, błędy konsoli, dostępność repozytorium i działanie endpointu. Zweryfikuj limity i sekrety w panelu hostingu. |

```bash
npm run lint && npm run build
```

Brak błędu lint/build nie dowodzi poprawności działania w przeglądarce. Projekt nie zawiera skryptu automatycznych testów w przesłanym `package.json`. Zmiany warto testować na danych demonstracyjnych w osobnym profilu lub prywatnym oknie, bez usuwania własnych kolekcji.

## 8. Dalsze kierunki rozwoju

| Pomysł | Miejsce rozpoczęcia | Uwagi |
| --- | --- | --- |
| Eksport/import kopii danych | Providery i modele LocalStorage | Walidacja pliku, wersjonowanie, potwierdzenie nadpisania. |
| Powtórki rozłożone w czasie | Model fiszki, `StudySession` | Zapis wyniku per karta, termin powtórki, migracja starych danych. |
| Więcej statystyk | `studyStats.js`, `Statistics.jsx` | Grupowanie po czasie i stabilnym id talii. |
| Testy automatyczne | Logika usług, selekcja słowa, CRUD | Najpierw testy funkcji czystych, potem integracja i E2E. |
| Ochrona tłumaczeń | `api/translate.js`, konfiguracja Vercel | Limit żądań, ograniczenie cache, monitorowanie użycia i warunków usługi. |
| Synchronizacja | Warstwa danych | Wymaga nowej architektury: uwierzytelnienia, backendu, polityki prywatności i migracji. |

## 9. Aktualizacja dokumentacji

Po zmianie kontraktu komponentu uaktualnij [components.md](components.md), po zmianie API [api.md](api.md), a po zmianie zapisu [data-model.md](data-model.md). Istotną decyzję zapisz w [ADR](adr/README.md). README powinien pozostać aktualnym punktem wejścia do dokumentacji, a screeny powinny pokazywać rzeczywistą wersję aplikacji.
