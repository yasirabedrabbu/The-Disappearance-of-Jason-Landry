import React from "react";
import {Composition} from "remotion";
import {layout} from "./data";
import {Main} from "./Main";
import {FPS, H, W} from "./theme";

export const Root: React.FC = () => (
  <Composition id="Episode" component={Main} durationInFrames={layout.total} fps={FPS} width={W} height={H} />
);