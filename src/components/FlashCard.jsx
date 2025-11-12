import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Counter from '@/components/Counter';
import { Button } from '@/components/ui/button';
import { Undo } from 'lucide-react';
import Card from '@/components/Card';
import CARDS from '@/lib/questions';

const messages = [
  'Desliza a la derecha para marcar como conocido',
  'Desliza a la izquierda para marcar como en aprendizaje',
  'Pulsa la tarjeta para ver la explicación',
  'Presiona el botón ⟲ para deshacer la última tarjeta',
];

const FlashCard = () => {
  const [cards, setCards] = useState(CARDS);
  const [result, setResult] = useState({
    like: 0,
    nope: 0,
  });
  const [history, setHistory] = useState([]);
  const [messageIndex, setMessageIndex] = useState(0);
  const activeIndex = cards.length - 1;

  const removeCard = (oldCard, swipe) => {
    setHistory((current) => [...current, { ...oldCard, swipe }]);
    setCards((current) =>
      current.filter((card) => {
        return card.id !== oldCard.id;
      })
    );
    setResult((current) => ({ ...current, [swipe]: current[swipe] + 1 }));
  };

  const undoSwipe = () => {
    const newCard = history.pop();
    if (newCard) {
      const { swipe } = newCard;
      setHistory((current) =>
        current.filter((card) => {
          return card.id !== newCard.id;
        })
      );
      setResult((current) => ({ ...current, [swipe]: current[swipe] - 1 }));
      setCards((current) => [...current, newCard]);
    }
  };

  const restart = () => {
    setCards(CARDS);
    setResult({ like: 0, nope: 0 });
    setHistory([]);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-2 items-center min-h-dvh max-w-xl mx-auto py-4">
      <div className="flex flex-row items-center w-full justify-center">
        {history.length + 1 > CARDS.length
          ? `${CARDS.length}/${CARDS.length}`
          : `${history.length + 1}/${CARDS.length}`}
      </div>

      <div className="w-full h-1 bg-gray-200 overflow-hidden">
        <div
          className="h-full bg-gray-400 transition-all duration-300"
          style={{ width: `${(history.length / CARDS.length) * 100}%` }}
        />
      </div>

      {cards.length > 0 && (
        <div className="flex flex-row items-top w-full justify-between pt-2">
          <Counter label="nope" count={result.nope} />
          <Counter label="like" count={result.like} />
        </div>
      )}

      <div className="justify-center items-center flex flex-1 w-full">
        <div className="relative w-full mx-4 h-[60vh] sm:h-[500px] max-w-[500px] max-h-[600px]">
          <AnimatePresence>
            {cards.map((card, index) => (
              <Card
                key={card.name}
                active={index === activeIndex}
                removeCard={removeCard}
                card={card}
              />
            ))}
            {cards.length === 0 && (
              <div className="w-full h-full bg-muted flex flex-col items-center justify-center rounded-xl gap-2 p-4">
                <div className="text-black text-lg font-medium mb-6">
                  Lo estas haciendo genial!
                </div>
                <div className="bg-green-400 text-white rounded-xl py-2 px-4 font-semibold w-full max-w-sm flex flex-row justify-between">
                  <p>Conocido</p>
                  <p>{result.like}</p>
                </div>
                <div className="bg-orange-400 text-white rounded-xl py-2 px-4 font-semibold w-full max-w-sm flex flex-row justify-between">
                  <p>En progreso</p>
                  <p>{result.nope}</p>
                </div>

                <Button
                  variant="secondary"
                  className="w-full max-w-sm rounded-xl mt-6 text-sm"
                  onClick={undoSwipe}
                >
                  Volver a la ultima pregunta
                </Button>
                <Button
                  className="w-full max-w-sm rounded-xl"
                  onClick={restart}
                >
                  Reiniciar
                </Button>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {cards.length > 0 && (
        <div className="flex flex-row items-center w-full justify-between px-8 py-4 gap-2">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full"
            disabled={history.length === 0}
            onClick={undoSwipe}
          >
            <Undo />
          </Button>
          <div className="rounded text-black text-center w-full text-sm md:text-base">
            {messages[messageIndex]}
          </div>
        </div>
      )}
    </div>
  );
};

export default FlashCard;
