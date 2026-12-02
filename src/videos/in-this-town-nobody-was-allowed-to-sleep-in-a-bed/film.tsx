import { defineFilm } from "../../engine";
import { timing } from "./kit";
import { World } from "./world";
import { scene1 } from "./scene1";
import { scene2 } from "./scene2";
import { scene3 } from "./scene3";
import { scene4 } from "./scene4";

export const film = defineFilm({
  id: "in-this-town-nobody-was-allowed-to-sleep-in-a-bed",
  title: "In This Town, Nobody Was Allowed to Sleep in a Bed",
  topic: "in-this-town",
  cut: "short",
  look: "overworld-day",
  post: { shaders: true },
  audio: { src: "audio/in-this-town-nobody-was-allowed-to-sleep-in-a-bed/mix.mp3" },
  captions: { words: timing.words, y: 0.72, motion: "on-beat" },
  World,
  scenes: [scene1, scene2, scene3, scene4],
});
