import { WelcomeHeroGlassRim } from "./components/glass-rim/welcome-hero-glass-rim.component";
import * as styles from "./welcome-hero-scroll-morph.css";

interface WelcomeHeroScrollMorphProps {
  children: React.ReactNode;
  meshReady: boolean;
}

export function WelcomeHeroScrollMorph({ children, meshReady }: WelcomeHeroScrollMorphProps) {
  return (
    <div className={styles.heroScrollMorphWrapper}>
      <div className={styles.heroMorphStage}>
        <div className={styles.heroMorphFrame}>
          <div className={styles.heroMorphContent}>{children}</div>
          <WelcomeHeroGlassRim meshReady={meshReady} />
        </div>
      </div>
    </div>
  );
}
