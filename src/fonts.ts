import {loadFont as loadBebas} from "@remotion/google-fonts/BebasNeue";
import {loadFont as loadInter} from "@remotion/google-fonts/Inter";
import {loadFont as loadMono} from "@remotion/google-fonts/IBMPlexMono";

export const display = loadBebas().fontFamily;
export const body = loadInter("normal", {weights: ["500", "700"], subsets: ["latin"]}).fontFamily;
export const mono = loadMono("normal", {weights: ["500"], subsets: ["latin"]}).fontFamily;