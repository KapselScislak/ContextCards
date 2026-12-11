# Modele danych i zapis lokalny

[README projektu](../README.md) · [Architektura](architecture.md) · [Komponenty](components.md)

## 1. LocalStorage

Dane są przechowywane jako JSON lub proste ciągi znaków w pamięci przeglądarki przypisanej do originu. Produkcja, localhost i różne porty mają odrębne dane. Przykłady poniżej są fikcyjnymi rekordami edukacyjnymi, nie kopią danych użytkownika.

| Klucz | Format | Moduł | Wartość początkowa |
| --- | --- | --- | --- |
| `contextcards-decks` | JSON: tablica talii | `DecksProvider.jsx` | `[]` |
| `contextcards-favorites` | JSON: tablica ulubionych | `FavoritesProvider.jsx` | `[]` |
| `contextcards-theme` | string | `ThemeProvider.jsx` | `light` |
| `contextcards-language` | string | `i18n.js` | `pl` |
| `contextcards-daily-word-settings` | JSON: obiekt | `DailyWordCard.jsx` | `{language:"en",level:"advanced",type:"all"}` |
| `contextcards-daily-word-history` | JSON: obiekt | `dailyWords.js` | `{seen:[],current:{}}` |
| `contextcards-study-history` | JSON: tablica rund | `studyStats.js` | `[]` |

Providery odczytują stan inicjalizatorem `useState`, a `useEffect` zapisuje kolekcję po zmianie. Większość odczytów przechwytuje błędy parsowania; sprawdzenie struktury danych jest częściowe. `i18n.js` odczytuje i zapisuje bez `try/catch`, a zapis historii słów jest wykonywany bezpośrednio przez `dailyWords.js` (błąd jest obsługiwany w `DailyWordContent`). Dane nie są szyfrowane przez aplikację ani synchronizowane między urządzeniami. Wyczyszczenie danych witryny może je usunąć.

## 2. Talie i fiszki

```json
{
  "id": "deck-example",
  "name": "Podróże",
  "libraryId": null,
  "cards": [
    {
      "id": "card-example",
      "word": "journey",
      "language": "en",
      "meaning": "podróż",
      "source": null,
      "createdAt": 1796947200000
    }
  ]
}
```

| Pole | Znaczenie |
| --- | --- |
| `deck.id`, `card.id` | Identyfikatory tworzone przez `crypto.randomUUID()`; powyżej uproszczone dla czytelności. |
| `deck.name` | Przycięta nazwa talii. |
| `deck.libraryId` | Identyfikator wzorca bibliotecznego lub `null`; identyfikuje import. |
| `cards` | Zagnieżdżona tablica fiszek; jedna talia może zawierać różne języki. |
| `word`, `meaning` | Teksty wymagane przez formularz, zapisywane po `trim()`. |
| `language` | Kod języka słowa, nie języka znaczenia. |
| `source` | Obiekt źródła lub `null`. |
| `createdAt` | Czas utworzenia fiszki w ms od epoki Unix (`Date.now()`). |

Talia nie ma własnego `createdAt` w aktualnym providerze. Fiszka nie przechowuje osobnego `meaningLanguage`, przykładu, poziomu ani harmonogramu powtórek. Znaczenie jest tekstem wybranym przez użytkownika.

### Operacje `useDecks()`

| Funkcja | Efekt |
| --- | --- |
| `createDeck(name, cards = [], libraryId = null)` | Tworzy talię i nowe identyfikatory kart; pomija duplikat niepustego `libraryId`. |
| `renameDeck(deckId, name)` | Zmienia nazwę wskazanej talii. |
| `deleteDeck(deckId)` | Usuwa talię razem z jej kartami. |
| `addCard(deckId, cardData)` | Dodaje fiszkę z nowym id i czasem utworzenia. |
| `updateCard(deckId, cardId, cardData)` | Łączy nowe pola ze starą fiszką. Formularz nie przekazuje id ani `createdAt`, więc je zachowuje. |
| `deleteCard(deckId, cardId)` | Usuwa wskazaną fiszkę z talii. |

Zmiany używają `setDecks(previous => ...)` i nowych tablic/obiektów. Walidacja nazw oraz wymaganych pól jest realizowana głównie w interfejsie; provider nie jest pełną warstwą walidacji danych. Zmiana lub usunięcie talii nie zmienia wcześniejszych rund nauki.

### Biblioteka

`LIBRARY_DECKS` w `src/data/libraryDecks.js` zawiera cztery angielskie talie, każda po sześć rekordów `word` i `meaning`. Wzorzec ma `id`, `name`, `language`, `level`, `category`, `cards`. Przy imporcie widok uzupełnia `language` i `source: null`, a provider tworzy niezależne identyfikatory. Edycja własnej kopii nie zmienia wzorca. Znaczenia w bibliotece są polskie niezależnie od języka interfejsu.

## 3. Słownictwo

`src/constants/language.js` definiuje sześć kodów: `en`, `de`, `es`, `fr`, `it`, `pl` oraz odpowiadające im locale do wymowy. `DEFAULT_LEARNING_LANGUAGE` to `en`.

### Zakres i klasyfikacja zbiorów

Według zestawienia danych w dotychczasowym README sześć plików CSV obejmuje 108 000 pozycji (po 18 000 na język), a trzy angielskie pliki JSON — 1 011 pozycji wyrażeń. Są to liczby rekordów, nie unikatowych lematów. Pliki słownictwa nie znajdowały się w archiwum kodu użytym do opracowania dokumentacji, dlatego liczby nie zostały ponownie przeliczone.

A0 to kategoria dostawcy, nie oficjalny poziom CEFR. Angielskie poziomy korzystają z opublikowanych klasyfikacji i szacunków częstotliwości; dla pozostałych języków poziom jest przybliżeniem na podstawie częstotliwości. Starsze ulubione zapisane przed dodaniem pola `level` mogą nie mieć oznaczenia poziomu. Źródła i licencje znajdują się w [README](../README.md#źródła-danych-i-licencje).

### Znormalizowany rekord słowa

```json
{
  "word": "journey",
  "level": "A2",
  "type": "word",
  "language": "en",
  "source": "https://lingvoberry.com/wordlists"
}
```

CSV jest parsowany z nagłówkiem, pominięciem komentarzy zaczynających się od `#` i pustych linii. Kod rozpoznaje kolumny `word`, `lemma`, `headword` oraz `level`, `cefr`, `band`, `cefr_level`, `cefr_band`. Normalizuje poziom do wielkich liter. Brak słowa lub poziomu wyklucza rekord. Poziom w przykładowym rekordzie jest ilustracyjny, nie potwierdzeniem faktycznego oznaczenia w zbiorze.

Angielskie JSON zawierają tablicę `data`. Pole tekstowe zależy od pliku: `phrasal_verb`, `collocation` albo `idiom`. Normalizacja dodaje `definition` z `meaning`, `example`, `type`, `language: "en"` i adres źródła. Wymagane są słowo, poziom i definicja.

| Grupa | Poziomy | Typy |
| --- | --- | --- |
| `basic` | A0–A2 | `all`, `word`, `phrasal`, `collocation`, `idiom` dla angielskiego. |
| `intermediate` | B1–B2 | Takie same typy. |
| `advanced` | C1–C2 | W UI wyłączone osobne `phrasal` i `collocation`; `all` nadal wczytuje wszystkie rodzaje i filtruje poziom. |

Dla języków innych niż angielski kod ładuje CSV; selektor typu jest ukryty. `all` dla angielskiego pobiera cztery pliki równolegle. A0 i inne oznaczenia dostawców są pomocnicze; nie są pomiarem umiejętności użytkownika.

### Ustawienia i historia

```json
{
  "seen": ["en:journey"],
  "current": {
    "en:basic:all": {"date":"Fri Dec 11 2026","id":"en:journey"}
  }
}
```

Id słowa to `language:word`, niezależnie od typu i poziomu. W `current` klucz jest kombinacją języka, grupy poziomów i typu. Jeśli data (`new Date().toDateString()`, lokalna data) jest dzisiejsza i zapisane słowo nadal należy do puli, `selectDailyWord` zwraca je bez kolejnego losowania. W przeciwnym razie odrzuca wcześniej widziane rekordy, losuje dostępny typ, następnie słowo tego typu. `skip=true` omija zapisane słowo i losuje z niewidzianych. Gdy pula się wyczerpie, zapisuje `id: null` i zwraca `null`. Historia narasta i nie ma mechanizmu resetu w interfejsie.

## 4. Ulubione i źródła

```json
{
  "id": "en:journey",
  "word": "journey",
  "language": "en",
  "meaning": "podróż",
  "meaningLanguage": "pl",
  "phonetic": "",
  "source": null,
  "createdAt": 1796947200000,
  "level": "A2"
}
```

`toggleFavorite(word, language, details = {})` usuwa istniejący wpis o tym id lub dodaje nowy na początku listy. `isFavorite` sprawdza obecność; `removeFavorite(id)` usuwa bez przełączania. Brak znaczenia i IPA to puste ciągi, domyślny `meaningLanguage` to `en`, brak poziomu lub źródła to `null`. Starsze wpisy mogą nie mieć `level` i UI pokazuje go warunkowo. Zapisany wpis nie jest automatycznie aktualizowany przez API.

Źródło może zawierać pola `label`, `url`, `license`, `licenseUrl` (nie wszystkie są wymagane przez kod). Przykładowo DeepL przekazuje etykietę i URL, a dane Wiktionary mogą zawierać informacje o licencji zwrócone z API. Fiszka skopiowana z ulubionych zachowuje przekazane źródło; znaczenie jest wstępnie wypełniane, jeśli jego język jest zgodny z językiem interfejsu. Ręczna zmiana słowa, języka lub znaczenia w formularzu usuwa powiązanie ze źródłem.

## 5. Historia nauki

```json
{
  "id": "round-example",
  "deckName": "Podróże",
  "knownCount": 4,
  "reviewCount": 2,
  "completedAt": 1796947200000
}
```

`saveStudyRound` generuje id i czas zakończenia, odczytuje dotychczasową historię i dopisuje rekord. Nie zapisuje konkretnych identyfikatorów kart ani talii. `StudySession` wywołuje funkcję po ostatniej odpowiedzi; nieukończona runda nie jest zapisywana. Każda powtórka zakończona do ostatniej karty to nowa runda.

`calculateStudyStats(history)` zwraca:

- `completedRounds`: długość historii;
- `knownCount`: suma znanych odpowiedzi;
- `reviewCount`: suma odpowiedzi do powtórki;
- `totalCards`: suma obu liczników, nie liczba unikatowych fiszek;
- `successRate`: `Math.round(knownCount / totalCards * 100)` dla niezerowej sumy, w przeciwnym razie 0.

W przykładzie wynik to 67%. Lokalny stan aktywnej sesji (`roundCards`, `answers`, `isFlipped`, `direction`) nie jest zapisywany jako niedokończona sesja. Obiekt odpowiedzi w pamięci ma `card` i `known` (boolean).

## 6. Spójność i przyszłe zmiany

Zmiany struktur zapisanych w LocalStorage powinny zachować obsługę starszych rekordów lub wprowadzić migrację. Warto rozważyć walidację pełnego schematu, wersjonowanie, eksport/import oraz ochronę przed konfliktami między kartami przeglądarki. W aktualnej wersji nie należy opisywać tych funkcji jako zaimplementowanych.
