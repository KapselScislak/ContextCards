# ADR 0001 – React SPA i routing klienta

**Status:** przyjęta. **Zakres:** frontend i wdrożenie.

## Kontekst

Aplikacja ma kilka interaktywnych widoków, wspólną nawigację i stan użytkownika. Nie wymaga renderowania każdej podstrony na serwerze ani osobnego HTML dla każdej kolekcji.

## Decyzja

Zastosowano React, Vite i React Router. `main.jsx` montuje providery i `BrowserRouter`, `App.jsx` definiuje trasy, `MainLayout` udostępnia `Outlet`. Pulpit ładowany jest bezpośrednio, inne strony przez `lazy` i `Suspense`. Vercel hostuje statyczny build i własny endpoint. Rewrite kieruje ścieżki SPA do `index.html` bez przechwytywania zasobów i API.

## Alternatywy

- Wielostronicowa aplikacja HTML: prostsze serwowanie stron, ale dodatkowa synchronizacja stanu między przeładowaniami i mniej wspólnych elementów interakcji.
- Framework SSR: mógłby zapewnić renderowanie serwerowe, ale wprowadza dodatkowe wymagania, które nie wynikają z obecnych funkcjonalności.
- Jedna podstrona z ręcznie sterowanymi sekcjami: mniej konfiguracji, lecz brak czytelnych adresów i wygodnej obsługi historii nawigacji.

## Konsekwencje

Wspólne komponenty i stan działają w jednej aplikacji. Leniwe ładowanie ogranicza kod widoków potrzebny na początku. Hosting musi obsługiwać fallback dla tras; osobno należy sprawdzić odświeżanie bezpośrednich adresów. Suspense nie zastępuje obsługi błędów modułów. Projekt nie wymaga SSR.

**Powiązany kod:** `src/main.jsx`, `src/App.jsx`, `src/layouts/MainLayout.jsx`, `vite.config.js`, `vercel.json`.
