import { memo } from "react";
import type { RendererType } from "@/components/misc/canvas-renderer/canvas-renderer.types";
import { MeshBackgroundCanvas } from "@/components/misc/mesh-background/mesh-background-canvas.component";
import {
  SHADER_CONFIG,
  getShaderQuality,
} from "@/components/misc/shaders/mesh-background/mesh-background.shader";
import { HERO_COMPOSITION_WINDOW } from "../../welcome-hero-mesh-data";
import * as styles from "./welcome-hero-filter-background.css";

const getHeroShaderQuality = () => getShaderQuality() * SHADER_CONFIG.heroQualityMultiplier;

interface WelcomeHeroFilterBackgroundProps {
  onRendererReady?: (type: RendererType) => void;
}

export const WelcomeHeroFilterBackground = memo(function WelcomeHeroFilterBackground({
  onRendererReady,
}: WelcomeHeroFilterBackgroundProps) {
  return (
    <div className={styles.welcomeMeshContainerStyles}>
      <MeshBackgroundCanvas
        quality={getHeroShaderQuality}
        animate={false}
        compositionWindow={HERO_COMPOSITION_WINDOW}
        className={styles.welcomeShaderCanvasStyles}
        debounceResize={200}
        respectVisibility
        onRendererReady={onRendererReady}
      />
    </div>
  );
});
