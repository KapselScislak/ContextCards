# ADR 0005 – Spójny system UI, motywy i animacje

**Status:** przyjęta. **Zakres:** wygląd i interakcje.

## Kontekst

Wiele widoków powinno mieć spójny wygląd, być użytecznych na mniejszych ekranach oraz wspierać polski i angielski interfejs. Fiszka wymaga obrotu i intuicyjnego oceniania.

## Decyzja

Paleta Modern Heritage dobrana przy użyciu Coolors (opis w README) stanowi podstawę tokenów CSS. `index.css` definiuje zmienne semantyczne i mapuje je na Tailwind; wariant `data-theme="dark"` zmienia wartości bez duplikowania całego arkusza. i18next przechowuje słowniki PL i EN, a język i motyw są zapisywane lokalnie. Motion realizuje gesty i obrót fiszki, Recharts prezentuje podsumowanie rundy, Lucide zapewnia wspólne ikony. Klasy Tailwind uzupełniają arkusze CSS modułów.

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

## Alternatywy

- Osobne wartości kolorów w każdym komponencie: szybkie pojedyncze zmiany, trudniejsze zachowanie spójności i motywów.
- Teksty wpisane w JSX: mniej konfiguracji, lecz kłopotliwe dodawanie języków.
- Same CSS transitions i ręczne gesty: brak dodatkowej biblioteki, ale więcej własnej logiki animacji i obsługi interakcji.

## Konsekwencje

Zmiany palety i języka są skoncentrowane w określonych plikach. Biblioteki zwiększają liczbę zależności; animacje wymagają sprzątania efektów i uwzględnienia ograniczonego ruchu. Warto utrzymać obsługę przycisków i klawiatury niezależnie od gestów. Obecny kod zawiera podstawowe mechanizmy dostępności, lecz pełny audyt pozostaje oddzielnym zadaniem.

**Powiązany kod:** `src/index.css`, `src/App.css`, `src/styles/`, `src/i18n.js`, `src/locales/`, `src/context/ThemeProvider.jsx`, `src/components/study/`.
