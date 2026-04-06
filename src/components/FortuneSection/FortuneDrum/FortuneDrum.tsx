import { useRef, useCallback, useImperativeHandle, forwardRef, type ComponentType } from "react";
import styles from "./FortuneDrum.module.scss";
import FortuneCard from "./FortuneCard/FortuneCard";
import DrumFrameSvg from "./DrumFrameSvg/DrumFrameSvg";
import Gift1 from "./PrizesSVGs/Gift1";
import Gift2 from "./PrizesSVGs/Gift2";

interface IconProps {
  className?: string;
}

export interface Card {
  id: number;
  topLabel: string;
  bottomLabel: string;
  Icon?: ComponentType<IconProps>;
  chance: number;
}

export interface FortuneDrumRef {
  spin: () => void;
}

interface FortuneDrumProps {
  cards?: Card[];
  onSpinComplete?: (wonCard: Card) => void;
}

const defaultCards: Card[] = [
  { id: 1, bottomLabel: "10", topLabel: "СКИДКА", Icon: Gift1, chance: 10 },
  { id: 2, bottomLabel: "15", topLabel: "СКИДКА", Icon: Gift2, chance: 25 },
  { id: 3, bottomLabel: "20", topLabel: "СКИДКА", Icon: Gift1, chance: 40 },
  { id: 4, bottomLabel: "25", topLabel: "СКИДКА", Icon: Gift1, chance: 55 },
  { id: 5, bottomLabel: "30", topLabel: "СКИДКА", Icon: Gift1, chance: 70 },
  { id: 6, bottomLabel: "50", topLabel: "СКИДКА", Icon: Gift1, chance: 85 },
];

const cells = 31; // Количество ячеек в барабане

function getRandomCard(cards: Card[]): Card {
  const chance = Math.random() * 100;
  for (const card of cards) {
    if (chance < card.chance) {
      return card;
    }
  }
  return cards[cards.length - 1];
}

export const FortuneDrum = forwardRef<FortuneDrumRef, FortuneDrumProps>(
  ({ cards = defaultCards, onSpinComplete }, ref) => {
    const listRef = useRef<HTMLDivElement>(null);
    const drumFrameRef = useRef<SVGSVGElement>(null);

    const cardWidth = 120;
    const cardGap = 16;
    const totalCardWidth = cardWidth + cardGap;
    const middleIndex = Math.floor(cells / 2); // 15
    const duration = 5000;

    const generateItems = useCallback((): Card[] => {
      const newItems: Card[] = [];
      for (let i = 0; i < cells; i++) {
        newItems.push(getRandomCard(cards));
      }
      return [...newItems, ...newItems, ...newItems];
    }, [cards]);

    const items: Card[] = generateItems();

    const spinToRandom = useCallback(() => {
      const winIndex = Math.floor(Math.random() * cells);
      console.log(winIndex);

      console.log(cards[winIndex % cards.length], winIndex);

      const offset =
        -((winIndex - middleIndex) * totalCardWidth) - cells * totalCardWidth;
      console.log(cards[middleIndex % cards.length]);

      requestAnimationFrame(() => {
        if (listRef.current) {
          listRef.current.style.transition = `transform ${duration}ms cubic-bezier(0.25, 0.1, 0.25, 1)`;
          listRef.current.style.transform = `translateX(${offset}px)`;
          console.log(offset);
        }
      });

      setTimeout(() => {
        if (listRef.current) {
          listRef.current.style.transition = "";
          listRef.current.style.transform = "";
        }

        if (onSpinComplete) {
          onSpinComplete(items[winIndex % items.length]);
        }
      }, duration);
    }, [cards, onSpinComplete, totalCardWidth, middleIndex, items]);

    useImperativeHandle(ref, () => ({
      spin: spinToRandom,
    }));

    return (
      <div className={styles.container}>
        <div className={styles.drumFrame}>
          <DrumFrameSvg ref={drumFrameRef} className={styles.drumFrameSvg} />

          <div className={styles.drumWrapper}>
            <div ref={listRef} className={styles.drumTrack}>
              {items.map((card, index) => (
                <FortuneCard
                  key={`${card.id}-${index}`}
                  topLabel={card.topLabel}
                  bottomLabel={card.bottomLabel}
                  Icon={card.Icon}
                  style={{ width: cardWidth }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

FortuneDrum.displayName = "FortuneDrum";

export default FortuneDrum;
