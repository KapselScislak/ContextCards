# Dokumentacja API

[README projektu](../README.md) · [Architektura](architecture.md) · [Modele danych](data-model.md)

## 1. Przegląd integracji

| Usługa | Metoda i adres | Moduł | Cel |
| --- | --- | --- | --- |
| Pliki statyczne | GET `vocabulary/{language}.csv`, `vocabulary/{file}.json` | `src/data/dailyWords.js` | Pula słów i wyrażeń. |
| FreeDictionaryAPI | GET `https://freedictionaryapi.com/api/v1/entries/{language}/{word}?translations=true` | `src/services/dictionaryApi.js` | Definicje, IPA, przykłady, tłumaczenia słownikowe. |
| WiktApi | GET `https://api.wiktapi.dev/v1/en/search?q=...&lang=...` | `src/services/suggestionsApi.js` | Podpowiedzi słów. |
| Własny endpoint | POST `/api/translate` | `src/services/translationApi.js`, `api/translate.js` | Przekazanie tekstu do DeepL bez ujawniania klucza. |
| DeepL | POST `https://api-free.deepl.com/v2/translate` lub `https://api.deepl.com/v2/translate` | `api/translate.js` | Tłumaczenie maszynowe. |

Adresy i kontrakty opisano zgodnie z kodem aplikacji. Nie są pełną dokumentacją dostawców ani gwarancją dostępności ich usług. Odnośnik do Google Translate w formularzu jest zwykłym linkiem otwieranym przez użytkownika, nie automatycznym wywołaniem API. Wymowa jest realizowana przez Speech Synthesis API przeglądarki.

## 2. Własny endpoint: POST /api/translate

Funkcja serwerowa eksportuje obiekt z asynchroniczną metodą `fetch(request)`. Wdrożenie znajduje się w Vercel. Frontend używa ścieżki względnej do tego samego originu.

### Żądanie

Nagłówek `Content-Type: application/json`.

```json
{
  "text": "journey",
  "from": "en",
  "to": "pl"
}
```

| Pole | Typ | Walidacja |
| --- | --- | --- |
| `text` | string | Wymagane; po `trim()` niepuste, maks. 2000 jednostek UTF-16 (`String.length`). |
| `from` | string | Wymagane: `en`, `de`, `es`, `fr`, `it`, `pl`. |
| `to` | string | Wymagane: te same sześć kodów. |

Klient nie przesyła klucza API. Klucz odczytuje funkcja serwerowa z `process.env.DEEPL_API_KEY`. Kod sprawdza jego obecność przed parsowaniem treści żądania. Dla poprawnego żądania z równymi językami zwraca przycięty tekst bez wywołania DeepL (jeżeli klucz jest skonfigurowany). Sam klient omija endpoint jeszcze wcześniej, gdy tekst jest pusty albo języki są identyczne.

### Odpowiedź sukcesu

Status HTTP 200, przykładowa treść (wynik DeepL może się różnić):

```json
{"translation":"podróż"}
```

### Odpowiedzi błędów

| HTTP | Pole `error` | Przyczyna |
| --- | --- | --- |
| 405 | `Method not allowed` | Metoda inna niż POST. |
| 500 | `API key is not configured` | Brak klucza w środowisku serwera. |
| 400 | `Invalid translation parameters` | Nieprawidłowy tekst lub kod języka. |
| 502 | `DeepL translation failed` | Dostawca zwrócił odpowiedź inną niż 2xx; dodatkowo `providerStatus` zawiera jego status. |
| 502 | `Empty translation` | Brak tekstu w `translations[0].text`. |
| 500 | `Translation request failed` | Wyjątek, w tym nieprawidłowy JSON, awaria sieci lub timeout dostawcy. |

Status 429 może pochodzić z infrastruktury lub dostawcy; sam handler nie implementuje limitera i błąd HTTP 429 od DeepL opakowuje jako 502 z `providerStatus: 429`. Konfiguracja zapory Vercel jest poza przesłanym kodem. Nie ma osobnej obsługi OPTIONS ani uwierzytelnienia użytkownika w tym handlerze.

### Komunikacja z DeepL

Jeśli klucz kończy się `:fx`, funkcja wybiera domenę `api-free.deepl.com`, w przeciwnym razie `api.deepl.com`. Nagłówek `Authorization: DeepL-Auth-Key ...` tworzony jest wyłącznie na serwerze. Treść zawiera `text: [text]`, `source_lang: from.toUpperCase()` oraz `target_lang` (dla angielskiego `EN-GB`, pozostałe kody wielkimi literami). Timeout dostawcy: 10 s. Timeout frontendu: 15 s. Odpowiedź jest redukowana do pojedynczego pola `translation`; klucz nie wraca do przeglądarki. Logi błędów zawierają status dostawcy lub nazwę wyjątku, nie treść żądania ani klucz.

### Przykład lokalny

Uruchomienie funkcji i konfigurację opisano w [README](../README.md#instalacja-i-uruchomienie-lokalne). Po uruchomieniu lokalnego Vercel Dev (dostosuj port wskazany w terminalu) można sprawdzić endpoint przykładowym nieszkodliwym tekstem:

```bash
curl -i http://localhost:3000/api/translate \
  -H 'Content-Type: application/json' \
  -d '{"text":"journey","from":"en","to":"pl"}'
```

Do testu walidacji (przy skonfigurowanym kluczu):

```bash
curl -i http://localhost:3000/api/translate \
  -H 'Content-Type: application/json' \
  -d '{"text":"","from":"en","to":"pl"}'
```

Oczekiwany status: 400. GET na tę ścieżkę powinien dać 405. Przykłady nie były wykonywane przeciwko rzeczywistej usłudze w ramach opracowania dokumentacji. Nie wysyłaj danych prywatnych ani dużej liczby żądań testowych.

## 3. Moduły klienckie

### `translationApi.js`

`translateText(text, from, to)` zwraca `Promise<string>`. Przycięty tekst, język źródłowy i docelowy tworzą klucz `JSON.stringify([from, to, normalizedText])` w mapie `translationCache`. Mapa przechowuje obietnice, więc jednoczesne żądania o identycznych parametrach mogą korzystać z jednej operacji. Po błędzie wpis jest usuwany, aby kolejne wywołanie mogło spróbować ponownie. Cache nie ma limitu liczby wpisów ani TTL i znika po przeładowaniu strony. Błędy HTTP i brak tłumaczenia są mapowane na `errors.translation`; wyjątki sieciowe propagują się do komponentów.

### `meaningSuggestionsApi.js`

`getTargetLanguage(language, interfaceLanguage)` zwraca język interfejsu, chyba że jest równy językowi słowa — wtedy dla `en` wybiera `pl`, a dla `pl` wybiera `en` (interfejs obsługuje tylko te dwa języki). `searchMeanings(word, language, targetLanguage)` zwraca pustą tablicę dla pustego słowa albo jedną propozycję tłumaczenia:

```json
[{"meaning":"podróż","partOfSpeech":"","definition":"","source":{"label":"DeepL","url":"https://www.deepl.com/translator"}}]
```

### `dictionaryApi.js`

`searchWord(word, language)` przycina tekst, zachowuje wielkość liter, koduje słowo przez `encodeURIComponent` i wykonuje GET z timeoutem 10 s. Puste słowo: `errors.emptyWord`; 404 lub brak `entries`: `errors.notFound`; inne błędy HTTP: `errors.generic`. Zwraca cały obiekt odpowiedzi. `DailyWordDetails` używa tylko części jego pól:

- `entries[].senses[]`, w tym `subsenses`, `definition`, `examples` i `translations`;
- `entries[].pronunciations[]` z `type` i `text` (szuka IPA);
- `source.url`, `source.license.name`, `source.license.url`.

Brak niektórych pól jest obsługiwany przez opcjonalny dostęp i wartości domyślne. Definicje są traktowane w interfejsie jako angielskie. Podane pola opisują oczekiwania kodu, nie formalny schemat całej usługi.

### `suggestionsApi.js` i `useWordSuggestions.js`

`searchSuggestions(query, language, signal)` używa `URLSearchParams`, GET i sygnału anulowania. Oczekuje `results[]` z `word`. Usuwa duplikaty, sortuje według dopasowania (dokładne, prefiks, dopasowania bez rozróżniania wielkości liter, reszta; następnie długość) i zwraca maksymalnie siedem słów. Hook czeka 350 ms od zmiany zapytania, działa od dwóch znaków i anuluje poprzedni efekt. Nie ma osobnego timeoutu w serwisie WiktApi; sygnał anulowania jest przekazywany przez hook. Błąd podpowiedzi nie powinien blokować ręcznego uzupełnienia formularza.

## 4. Prywatność i utrzymanie

- Sekret przechowywać wyłącznie po stronie serwera (`DEEPL_API_KEY`, bez prefiksu `VITE_`). Nie umieszczać wartości w repozytorium lub dokumentacji. Instrukcja pozyskania klucza dla uprawnionego konta: [DeepL API](https://www.deepl.com/pro-api), [pomoc DeepL](https://support.deepl.com/).
- Wpisywany tekst może trafić do WiktApi już podczas podpowiedzi słów, a po użyciu tłumaczenia do DeepL. Formularz zawiera ostrzeżenie o prywatności; nie zastępuje ono technicznej kontroli treści. Link Google Translate przekazuje słowo w URL po jego otwarciu.
- Endpoint jest publicznie dostępny, jeśli wdrożenie jest publiczne. Walidacja parametrów nie chroni sama przed nadużyciem limitu. Należy zweryfikować ograniczenia żądań w panelu Vercel i warunki/limity planu DeepL. Z kodu nie wynika, czy taka reguła jest aktywna.
- Aktualne warunki i limity planów należy sprawdzić u dostawcy: [DeepL API plans](https://support.deepl.com/hc/en-us/articles/360021200939-DeepL-API-plans), [warunki DeepL](https://www.deepl.com/en/pro-license). Nie należy przesyłać danych osobowych ani poufnych informacji.
- W razie ujawnienia sekretu należy go unieważnić i zastąpić, a nie tylko usunąć z bieżącego pliku.
- Źródła i licencje danych są opisane w [README](../README.md#źródła-danych-i-licencje). Dokumentacja nie zmienia licencji dostawców.
