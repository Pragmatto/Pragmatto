import React from "react";
import { WinterSnow as BaseWinterSnow } from "./WinterSnow";
import {
  ChristmasGarlandAccent as BaseChristmasGarlandAccent,
  WinterHeroScene as BaseWinterHeroScene,
  WinterWhiteBannerScene as BaseWinterWhiteBannerScene,
} from "./WinterDecorations";

/**
 * Master seasonal switch:
 * Set to `false` to instantly disable all snow & Christmas decorations,
 * or delete this `src/components/winter/` folder and its 3 import sites.
 */
export const ENABLE_WINTER_THEME = true;

export function WinterSnow(props) {
  if (!ENABLE_WINTER_THEME) return null;
  return React.createElement(BaseWinterSnow, props);
}

export function ChristmasGarlandAccent(props) {
  if (!ENABLE_WINTER_THEME) return null;
  return React.createElement(BaseChristmasGarlandAccent, props);
}

export function WinterHeroScene(props) {
  if (!ENABLE_WINTER_THEME) return null;
  return React.createElement(BaseWinterHeroScene, props);
}

export function WinterWhiteBannerScene(props) {
  if (!ENABLE_WINTER_THEME) return null;
  return React.createElement(BaseWinterWhiteBannerScene, props);
}
