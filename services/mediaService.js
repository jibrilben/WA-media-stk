const lock = (media) => {
  media.locked = true;
  return media;
};

const unlock = (media) => {
  media.locked = false;
  return media;
};

export default { lock, unlock };

