# Dokumentacja techniczna ContextCards

[Powrót do głównego README](../README.md)

Dokumentacja opisuje aplikację, jej kod i przyjęte rozwiązania. Pliki `.md` są dokumentami tekstowymi w formacie Markdown: GitHub wyświetla ich nagłówki, tabele, odnośniki, przykłady kodu i diagramy Mermaid. Nie trzeba instalować dodatkowej biblioteki ani uruchamiać osobnego programu, aby je czytać. Dokumentacja nie zmienia działania aplikacji.

README jest krótkim punktem wejścia: instalacja, funkcje, zrzuty, paleta, źródła i odnośniki. Szczegółowe diagramy i przykłady znajdują się w dokumentach poniżej.

## Od czego zacząć?

| Dokument | Pytanie, na które odpowiada |
| --- | --- |
| [README projektu](../README.md) | Czym jest ContextCards, jak uruchomić aplikację i co potrafi? |
| [architecture.md](architecture.md) | Jak widoki, komponenty, konteksty i usługi współpracują? |
| [components.md](components.md) | Co robi każdy komponent, jakie dane otrzymuje i jak go użyć? |
| [data-model.md](data-model.md) | Jak wyglądają dane talii, fiszek, ulubionych i statystyk oraz gdzie są zapisywane? |
| [api.md](api.md) | Jak aplikacja pobiera definicje, podpowiedzi i tłumaczenia? Jak działa własny endpoint? |
| [development.md](development.md) | Jak rozbudować aplikację i sprawdzić, czy zmiany niczego nie zepsuły? |
| [adr/](adr/README.md) | Dlaczego zastosowano konkretne rozwiązania zamiast innych? |
| [screenshots/](screenshots/) | Jak wygląda działająca aplikacja? |

## Układ plików

```text
ContextCards/
├── README.md
└── docs/
    ├── index.md
    ├── architecture.md
    ├── components.md
    ├── api.md
    ├── data-model.md
    ├── development.md
    ├── adr/
    │   ├── README.md
    │   ├── 0001-react-spa.md
    │   ├── 0002-context-localstorage.md
    │   ├── 0003-translation-backend.md
    │   ├── 0004-vocabulary-scope.md
    │   └── 0005-ui-system.md
    └── screenshots/
```

Główny `README.md` znajduje się w katalogu projektu. `docs/adr/README.md` jest tylko lokalnym spisem decyzji. Nie należy przenosić go do katalogu głównego.

## Jak korzystać z dokumentacji podczas pracy z kodem?

Przykład: tworzenie fiszki. W architekturze znajdziesz przepływ od formularza do providera, w dokumentacji komponentów opis formularza i podpowiedzi, w dokumentacji API opis tłumaczeń, a w modelach danych strukturę zapisywanej fiszki. Jeżeli zechcesz zmienić sposób zapisu, decyzja ADR 0002 wyjaśnia obecny wybór Context API i LocalStorage.

ADR to Architecture Decision Record, czyli krótki zapis decyzji technicznej. Nie jest to konfiguracja ani kod wykonywalny. Każdy dokument przedstawia kontekst, decyzję, alternatywy i konsekwencje. Zapisy opisują przyjętą implementację retrospektywnie.

Przykłady JSX w dokumentacji służą do wyjaśniania istniejącego kodu. Instrukcje rozbudowy są propozycjami na przyszłość, a nie funkcjami już zaimplementowanymi. Przy zmianie kodu należy aktualizować odpowiedni opis.
