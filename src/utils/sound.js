const sounds = {
  click: new Audio("/sounds/click.wav"),
  correct: new Audio("/sounds/correct.wav"),
  wrong: new Audio("/sounds/wrong.wav"),
};

Object.values(sounds).forEach(sound => {
  sound.volume = 0.6;
  sound.load();
});

export function playSound(type) {
  if (!sounds[type]) return;
  sounds[type].currentTime = 0;
  sounds[type].play().catch(() => {});
}
