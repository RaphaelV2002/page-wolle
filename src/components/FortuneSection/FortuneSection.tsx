import { useState, useRef } from 'react'
import { FortuneDrum, type Card, type FortuneDrumRef } from './FortuneDrum/FortuneDrum'
import FortuneButton from './FortuneButton/FortuneButton'
import styles from './FortuneSection.module.scss'
import FortuneHeader from './FortuneHeader/FortuneHeader'
import FortuneFooter from './FortuneFooter/FortuneFooter'
import confetti from 'canvas-confetti'
import GiftIcon from './FortuneDrum/PrizesSVGs/GiftIcon'


interface FortuneSectionProps {
  cards?: Card[]
}

export function FortuneSection({ cards }: FortuneSectionProps) {
  const [winner, setWinner] = useState<Card | null>(null)
  const [isSpinning, setIsSpinning] = useState(false)
  const drumRef = useRef<FortuneDrumRef>(null)
  const starRef = useRef<SVGSVGElement>(null)

  const handleSpinComplete = (wonCard: Card) => {
    setWinner(wonCard)
    setIsSpinning(false)

    // Запуск конфетти при выигрыше из позиции Star
    if (starRef.current) {
      const rect = starRef.current.getBoundingClientRect()
      const originX = rect.left + rect.width / 2
      const originY = rect.top + rect.height / 2
      
      // Преобразуем в нормализованные координаты (0-1)
      const normalizedX = originX / window.innerWidth
      const normalizedY = originY / window.innerHeight

      confetti({
        particleCount: 50,
          spread: 360,
        origin: { x: normalizedX, y: normalizedY },
        colors: ['#ffffff', '#0036A7', '#D62718',],
        shapes: ['star'],
        scalar: 1.2,
      })
    }
  }

  const handleSpin = () => {
    if (isSpinning) return
    setIsSpinning(true)
    drumRef.current?.spin()
  }

  return (
    <section className={styles.fortuneSection}>
      <FortuneHeader ref={starRef} isWinner={!!winner} />
      
      
      <FortuneDrum ref={drumRef} cards={cards} onSpinComplete={handleSpinComplete} />
      
      <FortuneButton onClick={handleSpin} icon={<GiftIcon />} disabled={isSpinning} />
      
      {winner && (
        <div className={styles.winnerModal}>
          <div className={styles.winnerContent}>
            <h2>Поздравляем!</h2>
            <p>Вы выиграли скидку {winner.bottomLabel}%</p>
            <button className={styles.winnerButton} onClick={() => setWinner(null)}>Забрать</button>
          </div>
        </div>
      )}

      <FortuneFooter />
    </section>
  )
}

export default FortuneSection
