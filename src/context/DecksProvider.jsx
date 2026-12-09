import { useState, useEffect } from "react";
import { DecksContext } from "./DecksContext";

const STORAGE_KEY = "contextcards-decks";

function loadDecks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function DecksProvider({ children }) {
  const [decks, setDecks] = useState(loadDecks);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(decks));
    } catch (error) {
      console.warn("Could not save decks:", error);
    }
  }, [decks]);

  function createDeck(name, cards = [], libraryId = null) {
    const newDeck = {
      id: crypto.randomUUID(),
      name: name.trim(),
      libraryId,
      cards: cards.map((card) => ({
        ...card,
        id: crypto.randomUUID(),
        createdAt: Date.now(),
      })),
    };

    setDecks((previous) => {
      if (libraryId && previous.some((deck) => deck.libraryId === libraryId)) {
        return previous;
      }

      return [...previous, newDeck];
    });
  }

  function renameDeck(deckId, name) {
    setDecks((previous) =>
      previous.map((deck) =>
        deck.id === deckId ? { ...deck, name: name.trim() } : deck,
      ),
    );
  }

  function deleteDeck(deckId) {
    setDecks((previous) => previous.filter((deck) => deck.id !== deckId));
  }

  function addCard(deckId, cardData) {
    const newCard = {
      ...cardData,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };

    setDecks((previous) =>
      previous.map((deck) =>
        deck.id === deckId
          ? {
              ...deck,
              cards: [...deck.cards, newCard],
            }
          : deck,
      ),
    );
  }

  function updateCard(deckId, cardId, cardData) {
    setDecks((previous) =>
      previous.map((deck) =>
        deck.id === deckId
          ? {
              ...deck,
              cards: deck.cards.map((card) =>
                card.id === cardId ? { ...card, ...cardData } : card,
              ),
            }
          : deck,
      ),
    );
  }

  function deleteCard(deckId, cardId) {
    setDecks((previous) =>
      previous.map((deck) =>
        deck.id === deckId
          ? {
              ...deck,
              cards: deck.cards.filter((card) => card.id !== cardId),
            }
          : deck,
      ),
    );
  }

  return (
    <DecksContext.Provider
      value={{
        decks,
        createDeck,
        renameDeck,
        deleteDeck,
        addCard,
        updateCard,
        deleteCard,
      }}
    >
      {children}
    </DecksContext.Provider>
  );
}

export default DecksProvider;
