import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';

const Card = ({ card, removeCard, active }) => {
  const [leaveX, setLeaveX] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const x = useMotionValue(0);
  const leaveY = 0;

  const rotate = useTransform(x, [-200, 0, 200], [-20, 0, 20]);
  const borderColor = useTransform(x, (value) => {
    if (value > 30) return '#34d399';
    if (value < -30) return '#fb923c';
    return '#e5e7eb';
  });

  const dragRef = useRef(false);

  function handlePointerDown() {
    dragRef.current = false;
  }

  function handleDrag() {
    dragRef.current = true;
  }

  function handleFlip() {
    if (!dragRef.current) {
      setFlipped((f) => !f);
    }
  }

  const onDragEnd = (_e, info) => {
    if (info.offset.x > 150) {
      setLeaveX(1000);
      removeCard(card, 'like');
    }
    if (info.offset.x < -150) {
      setLeaveX(-1000);
      removeCard(card, 'nope');
    }
  };

  return (
    <motion.div
      layout="position"
      drag={true}
      style={{
        x,
        rotate,
        borderColor,
        borderWidth: 2,
        borderStyle: 'solid',
        borderRadius: 16,
        transformStyle: 'preserve-3d',
      }}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      onDragEnd={onDragEnd}
      initial={{
        scale: 1,
      }}
      exit={{
        x: leaveX,
        y: leaveY,
        opacity: 0,
        scale: 0.5,
        transition: { duration: 0.2 },
      }}
      className={`
                rounded-2xl 
                flex items-center justify-center 
                text-xl font-semibold text-gray-800
                p-6
                absolute w-full h-full
                ${active ? 'bg-white z-10' : 'bg-gray-100'}
            `}
      animate={{ rotateY: flipped ? 180 : 0 }}
      transition={{ duration: 0.3 }}
      onClick={handleFlip}
      onDrag={handleDrag}
      onPointerDown={handlePointerDown}
    >
      {active && (
        <>
          <div
            className="absolute inset-0 w-full h-full flex items-center justify-center p-4 text-xl"
            style={{ backfaceVisibility: 'hidden' }}
          >
            {card.name}
          </div>
          <div
            className="absolute inset-0 w-full h-full flex items-center justify-center p-8 text-xl"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            {card.text}
          </div>
        </>
      )}
    </motion.div>
  );
};

export default Card;
