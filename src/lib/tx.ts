import { getState } from "../engine/store";
import { fill } from "./profile";

/** Text with the learner's own details filled in. */
export const tx = (text: string): string => fill(text, getState().profile);
