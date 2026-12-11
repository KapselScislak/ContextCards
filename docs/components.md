# Dokumentacja komponentów

[README projektu](../README.md) · [Architektura](architecture.md) · [Modele danych](data-model.md)

Dokumentacja referencyjna 19 komponentów z katalogu `src/components/` oraz widoków, layoutu, providerów i własnego hooka w formie Markdown: przeznaczenie, kontrakt propsów i przykłady JSX. Nie jest uruchamialnym Storybookiem. Diagram przedstawia własne komponenty rzeczywiście renderowane w kodzie; pomija elementy HTML, komponenty ikon oraz elementy bibliotek. Powtarzające się komponenty są grupowane dla czytelności.

## 1. Drzewo komponentów

```mermaid
flowchart TD
  A[App] --> L[MainLayout]
  L --> SB[SideBar]
  SB --> LS[LanguageSwitcher]
  SB --> TS[ThemeSwitcher]
  L --> F[Footer]
  L --> O[Outlet]
  O --> D[Dashboard]
  O --> FV[Favorites]
  O --> DE[Decks]
  O --> LI[Library]
  O --> C[CreateCard]
  O --> ST[Study]
  O --> STA[Statistics]
  O --> NF[NotFound]
  D --> DC[DailyWordCard]
  DC --> DWC[DailyWordContent]
  DWC --> DD[DailyWordDetails]
  DD --> FB[FavoriteButton]
  DD --> PR[PronunciationButton]
  DD --> CL[CreateCardLink]
  DD --> WT[WordTranslation]
  DD --> TT[TranslatableText]
  WT --> TT
  FV --> FB
  FV --> PR
  FV --> CL
  FV --> WT
  FV --> TT
  DE --> DS[DeckSection]
  DE --> CL
  DS --> CL
  DS --> DK[DeckCard]
  DK --> PR
  C --> MS[MeaningSuggestions]
  ST --> SS[StudySession]
  SS --> FC[Flashcard]
  SS --> SU[StudySummary]
  STA --> SC[StatCard - lokalny]
```

Wszystkie osiem widoków korzysta również z `PageHeader` (w niektórych ścieżkach warunkowo). Providery otaczające `App` są przedstawione w [architekturze](architecture.md#2-inicjalizacja-i-trasy). `CreateCard` renderuje listę podpowiedzi słów bezpośrednio, używając własnego hooka.

## 2. Widoki

Wszystkie pliki w `src/pages/` są komponentami bez własnych propsów. Dane pobierają z kontekstów, routera, usług i lokalnego stanu.

| Widok | Stan / źródła | Najważniejsze zachowanie |
| --- | --- | --- |
| `Dashboard` | `useDecks`, `useFavorites` | Wylicza liczniki, wyświetla słówko dnia i odnośniki. |
| `Favorites` | `useFavorites`, i18next | Grupuje ulubione według języka, pokazuje źródło, poziom i znaczenie, umożliwia usunięcie lub utworzenie fiszki. |
| `Decks` | `useDecks`, formularz nazwy, `search`, `language`, `sortBy` | Filtruje nazwę i obecność kart danego języka; sortuje kopię listy; tworzy talię. |
| `Library` | `LIBRARY_DECKS`, `useDecks` | Podgląd i import talii z ochroną przed duplikatem (`libraryId` oraz starszy wariant porównania nazwy i słów). |
| `CreateCard` | `useLocation`, `useParams`, `useNavigate`, `useDecks`, formularz, hook podpowiedzi | Tworzenie/edycja fiszki, wybór lub tworzenie talii, walidacja, zapis i powrót do kolekcji. |
| `Study` | `useDecks`, `selectedDeckId`, `shuffle`, `session`, `direction` | Przygotowanie niepustej talii, kopiowanie/tasowanie kart, uruchomienie sesji. |
| `Statistics` | `useDecks`, `useFavorites`, `loadStudyHistory` | Agreguje historię i liczniki kolekcji; lokalny komponent `StatCard`. |
| `NotFound` | i18next, router | Informuje o nieznanej trasie i umożliwia powrót. |

## 3. Komponenty współdzielone

11 plików JSX w `src/components/` (poza podkatalogami). Pozostałe osiem komponentów opisano w sekcjach 4–6. `?` oznacza prop opcjonalny z wartością domyślną lub treścią opcjonalną. Przykłady zakładają import komponentu i umieszczenie go wewnątrz aplikacji, z routerem, i18next oraz wymaganym providerem.

| Komponent | Propsy | Odpowiedzialność i zależności |
| --- | --- | --- |
| `PageHeader` | `title`, `description`, `children?` | Nagłówek podstrony, opcjonalne akcje w `children`. |
| `CreateCardLink` | `word?=""`, `language?="en"`, `meaning?=""`, `source?=null`, `deckId?=""` | Link `/cards/new` z danymi w stanie nawigacji. |
| `FavoriteButton` | `word`, `language`, `details?={}`, `disabled?=false` | Sprawdza i przełącza ulubione przez `useFavorites`; `aria-pressed`. |
| `PronunciationButton` | `word`, `language` | Speech Synthesis API, dobór głosu, obsługa błędu i braku wsparcia. |
| `TranslatableText` | `text`, `from`, `to`, `showOriginal?=true` | Opcjonalne tłumaczenie, lokalny stan ładowania, błędu i widoczności. |
| `WordTranslation` | `word`, `language` | Tłumaczy wyraz na język interfejsu; zwraca `null` gdy języki są identyczne lub słowo puste. |
| `MeaningSuggestions` | `word`, `language`, `onSelect(item)` | Pobiera propozycję znaczenia DeepL, przekazuje wybrany obiekt do formularza. |
| `SideBar` | — | Nawigacja przez `NavLink` i kontrolki personalizacji. |
| `Footer` | — | Nawigacja, odnośniki do źródeł i informacje o projekcie. |
| `LanguageSwitcher` | — | Zmienia język interfejsu przez i18next. |
| `ThemeSwitcher` | — | Przełącza motyw przez `useTheme`. |

### PageHeader i CreateCardLink

```jsx
<PageHeader title="Moje talie" description="Zarządzaj fiszkami">
  <CreateCardLink word="journey" language="en" meaning="podróż" />
</PageHeader>
```

`PageHeader` nie zna stanu kolekcji. Link nie zapisuje fiszki — jedynie przekazuje dane do formularza. W docelowym komponencie teksty nagłówka zwykle pochodzą z `t(...)`.

### FavoriteButton i PronunciationButton

```jsx
<PronunciationButton word="journey" language="en" />
<FavoriteButton
  word="journey"
  language="en"
  details={{ meaning: "podróż", meaningLanguage: "pl", level: "A2" }}
/>
```

`FavoriteButton` rozpoznaje wpis według identyfikatora `język:słowo`. `details` może zawierać `meaning`, `meaningLanguage`, `phonetic`, `source`, `level`. Zapis wymaga `FavoritesProvider`. Przycisk wymowy korzysta z głosu dostępnego w przeglądarce, z szybkością 0,85; nie pobiera pliku audio z własnego API.

### TranslatableText i WordTranslation

```jsx
<TranslatableText text="A long journey" from="en" to="pl" />
<WordTranslation word="journey" language="en" />
```

Pierwszy komponent pokazuje oryginalny tekst oraz przycisk tłumaczenia, jeśli `from !== to`. Po pierwszym udanym żądaniu kolejne kliknięcie tylko zmienia widoczność wyniku. Drugi korzysta z języka interfejsu i renderuje `TranslatableText` z `showOriginal={false}`. Przy zmianie danych warto nadać elementowi odpowiedni `key`, jak robią to rzeczywiste widoki, aby nie pozostał wynik poprzedniego słowa.

### MeaningSuggestions

```jsx
<MeaningSuggestions
  key={JSON.stringify([word, language, interfaceLanguage])}
  word={word}
  language={language}
  onSelect={(item) => {
    setMeaning(item.meaning);
    setSource(item.source);
  }}
/>
```

Przykład zakłada stan `word`, `language`, `interfaceLanguage` oraz funkcje `setMeaning` i `setSource` w komponencie rodzica. Rzeczywisty `CreateCard` aktualizuje obiekt `form`. `onSelect` dostaje obiekt z `meaning`, `partOfSpeech`, `definition`, `source`. Obecna implementacja zwraca pojedynczą propozycję, a pola części mowy i definicji są puste. Gdy język słowa jest równy językowi interfejsu, `getTargetLanguage` wybiera drugi z PL/EN. Komponent jest montowany warunkowo przez formularz.

## 4. Słówko dnia (`components/dashboard/`)

| Komponent | Propsy | Stan i kontrakt |
| --- | --- | --- |
| `DailyWordCard` | — | `settings`; zapisuje język, grupę poziomów, rodzaj słowa. Normalizuje niedostępne opcje. |
| `DailyWordContent` | `language`, `level`, `type` | `vocabulary`, `item`, `isLoading`, `error`; pobiera i losuje słowo, odróżnia błąd, pustą kategorię i wyczerpanie. |
| `DailyWordDetails` | `item` | `result`, `error`; definicja, przykład, IPA, źródło, tłumaczenie, ulubione, link do kreatora. |

```jsx
<DailyWordCard />
```

Wewnątrz rodzica:

```jsx
<DailyWordContent
  key={`${language}:${level}:${type}`}
  language={language}
  level={level}
  type={type}
/>
```

`level` jest identyfikatorem grupy (`basic`, `intermediate`, `advanced`), nie napisem `B1`. `item.level` jest natomiast oznaczeniem pojedynczego słowa (`A0`–`C2`). `DailyWordDetails` otrzymuje znormalizowany rekord opisany w [modelach danych](data-model.md#3-słownictwo). Definicja z JSON pozwala ominąć żądanie słownikowe. Dla CSV szczegóły są pobierane z API; brak definicji nie usuwa możliwości odsłuchania lub utworzenia fiszki.

## 5. Kolekcje (`components/decks/`)

| Komponent | Propsy | Zachowanie |
| --- | --- | --- |
| `DeckSection` | `deck` | Nazwa, liczba kart, edycja nazwy, potwierdzane usuwanie, renderowanie `DeckCard` i link do dodawania. |
| `DeckCard` | `card`, `deckId` | Słowo, znaczenie, język, źródło (jeśli dostępne), wymowa, link edycji i potwierdzane usunięcie. |

```jsx
{decks.map((deck) => <DeckSection key={deck.id} deck={deck} />)}
```

`decks` pochodzi z `useDecks()`. `DeckSection` i `DeckCard` wywołują akcje kontekstu, a nie modyfikują przekazanych obiektów bezpośrednio. Identyfikator talii umożliwia odnalezienie fiszki bez globalnego wyszukiwania po tekście.

## 6. Nauka (`components/study/`)

| Komponent | Propsy | Zachowanie |
| --- | --- | --- |
| `StudySession` | `deckName`, `cards`, `direction`, `onDirectionChange(value)`, `onExit()` | Właściciel stanu rundy; zapis zakończenia, postęp, powtórka i zmiana kierunku. |
| `Flashcard` | `card`, `showMeaning`, `onFlip()`, `onAnswer(known)`, `hasNextCard` | Wizualizacja i animacje karty, kliknięcie/spacja, przeciąganie i strzałki. |
| `StudySummary` | `deckName`, `knownCount`, `reviewCount`, `onRepeat()`, `onRestart()`, `onExit()` | Wykres kołowy i procent, powtórzenie błędnych kart, restart, wyjście. |

```jsx
<StudySession
  deckName={session.deckName}
  cards={session.cards}
  direction={direction}
  onDirectionChange={setDirection}
  onExit={() => setSession(null)}
/>
```

`cards` musi być niepustą listą; zapewnia to `Study`. `direction` przyjmuje `word` lub `meaning`. `StudySession` oblicza `showMeaning` na podstawie kierunku i `isFlipped`.

```jsx
<Flashcard
  key={currentCard.id}
  card={currentCard}
  showMeaning={showMeaning}
  onFlip={() => setIsFlipped((previous) => !previous)}
  onAnswer={handleAnswer}
  hasNextCard={currentIndex < roundCards.length - 1}
/>
```

Przykład pochodzi ze sposobu użycia w `StudySession`. `known=true` oznacza odpowiedź „Umiem” (w lewo), `false` – „Do powtórki” (w prawo). Próg gestu to 100 px. `useMotionValue` i `useTransform` wiążą pozycję z obrotem i przezroczystością. `leavingRef` blokuje powtórne ocenienie, a sprzątanie efektu zatrzymuje animację i usuwa nasłuch klawiatury. Przy ograniczonym ruchu odpowiedź jest przekazywana bez animacji odlotu.

```jsx
<StudySummary
  deckName="Everyday English"
  knownCount={4}
  reviewCount={2}
  onRepeat={repeatUnknown}
  onRestart={restartRound}
  onExit={exitSession}
/>
```

W przykładzie funkcje callback dostarcza rodzic. Dla 4 z 6 odpowiedzi wynik to 67%; fragmenty wykresu mają kolory zielony i pomarańczowy. `StudySummary` nie zapisuje historii — odpowiada za prezentację wyników. Przycisk powtórki jest dostępny, gdy istnieją karty do powtórzenia.

## 7. Providery, hooki i komponenty pomocnicze

| Element | Kontrakt | Zastosowanie |
| --- | --- | --- |
| `ThemeProvider` | `children` | `theme`, `setTheme`, `toggleTheme` przez `useTheme()`. |
| `FavoritesProvider` | `children` | `favorites`, `isFavorite`, `toggleFavorite`, `removeFavorite` przez `useFavorites()`. |
| `DecksProvider` | `children` | `decks`, akcje CRUD talii i fiszek przez `useDecks()`. |
| `useWordSuggestions` | `(query, language, enabled)` | Zwraca `{suggestions, suggestionsError}`; min. 2 znaki, debounce 350 ms, anulowanie nieaktualnego efektu. |
| `StatCard` | `icon`, `label`, `value`, `color?=""` | Lokalny komponent z `Statistics.jsx`, wyświetla licznik. |
| `MainLayout` | — | `SideBar`, `Outlet`, `Footer`; wspólna struktura podstron. |
| `App` | — | Router i fallback `Suspense`. |

```jsx
const { suggestions, suggestionsError } = useWordSuggestions(word, "en", true);
```

Hook wywołuje się bezwarunkowo na najwyższym poziomie komponentu; `enabled` steruje jego działaniem. Każdy hook kontekstowy rzuca wyjątek przy użyciu poza właściwym providerem.

## 8. Zasady ponownego użycia

- Stan umieszczać w najbliższym wspólnym rodzicu, a do dzieci przekazywać dane i callbacki.
- Nowe teksty interfejsu dodawać w obu plikach `locales/`.
- Zachować znaczenie parametrów `language`, `from`, `to` (kody języków), nie mylić z nazwami prezentowanymi w UI.
- W przypadku zmiany tożsamości danych zadbać o reset stanu asynchronicznego; nie stosować losowego `key` przy każdym renderze.
- Weryfikować funkcje zarówno z prawidłowymi danymi, jak i pustymi listami, błędami API i obsługą klawiaturą.
