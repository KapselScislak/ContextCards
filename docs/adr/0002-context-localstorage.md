# ADR 0002 – Context API i LocalStorage

**Status:** przyjęta. **Zakres:** stan i trwałość danych.

## Kontekst

Talie i ulubione są potrzebne w różnych widokach. Użytkownik powinien zachować dane po odświeżeniu bez rejestracji i serwera bazy danych. Stan formularza i sesji nie musi być globalny.

## Decyzja

Trzy osobne providery zarządzają taliami, ulubionymi i motywem. Własne hooki udostępniają dane i akcje. Providery odczytują stan początkowy z LocalStorage i zapisują zmiany efektami. Historia słów i rund korzysta z osobnych modułów oraz kluczy. Stan formularza, filtrów i bieżącej rundy pozostaje lokalny.

## Alternatywy

- Przekazywanie wszystkich danych przez propsy od `App`: prosty mechanizm, lecz wiele niepotrzebnych pośredników.
- Zustand lub Redux: przydatne przy bardziej rozbudowanym stanie; dodatkowa zależność niewymagana przy obecnym podziale.
- Baza danych i konta: synchronizacja urządzeń, ale także backend, autoryzacja, bezpieczeństwo i zarządzanie danymi.

## Konsekwencje

Brak konta i prosty zapis lokalny ograniczają zakres backendu. Aktualizacje kolekcji są niemutowalne i dostępne dla wszystkich zainteresowanych widoków. LocalStorage jest ograniczony do originu i może zostać wyczyszczony; nie jest bezpiecznym magazynem sekretów. Brak wersjonowania, kopii zapasowej, synchronizacji kart przeglądarki i pełnej walidacji to ograniczenia do uwzględnienia przy rozbudowie.

**Powiązany kod:** `src/context/`, `src/services/studyStats.js`, `src/data/dailyWords.js`. [Modele danych](../data-model.md).
