# ADR 0003 – Tłumaczenia przez funkcję serwerową

**Status:** przyjęta. **Zakres:** integracja DeepL.

## Kontekst

Automatyczne tłumaczenie korzysta z API wymagającego sekretu. Kod JavaScript wysyłany do przeglądarki jest dostępny dla użytkownika, więc umieszczenie klucza we frontendzie byłoby niewłaściwe. Tłumaczenia są dodatkiem do ręcznego tworzenia fiszek.

## Decyzja

Frontend wysyła POST na `/api/translate`. Funkcja Vercel odczytuje `DEEPL_API_KEY` ze środowiska serwera, sprawdza metodę i parametry, stosuje timeout i przekazuje tylko wynik tłumaczenia (lub komunikat błędu). `translationApi.js` przechowuje obietnice tłumaczeń w pamięci, usuwa wpis po błędzie. W UI tłumaczenia są oznaczone nazwą DeepL. Klucz nie jest częścią bundle'a frontendowego.

## Alternatywy

- Bezpośrednie wywołanie DeepL z przeglądarki z sekretem: odrzucone ze względu na ekspozycję klucza.
- Osobny serwer Express: możliwy, ale oznacza dodatkowy proces, konfigurację hostingu i integrację originów.
- Wyłącznie ręczne znaczenia i link zewnętrzny: prostsze i nadal dostępne jako wariant, lecz bez zintegrowanych podpowiedzi.

## Konsekwencje

Klucz pozostaje na serwerze, ale publiczna ścieżka nie jest tym samym co uwierzytelniony endpoint. Koszty i limity dostawcy wymagają kontroli; sam kod nie realizuje rate limitu. Należy sprawdzić zaporę Vercel, aktualne warunki konta i unikać danych osobowych w tekście. Bez skonfigurowanego backendu automatyczne tłumaczenie nie działa, a ręczne fiszki nadal są możliwe.

**Powiązany kod:** `api/translate.js`, `src/services/translationApi.js`, `src/services/meaningSuggestionsApi.js`, `src/components/TranslatableText.jsx`, `src/components/MeaningSuggestions.jsx`. [API](../api.md).
