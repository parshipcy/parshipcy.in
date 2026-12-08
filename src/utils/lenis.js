let instance = null;

export function setLenis(next) {
  instance = next;
}

export function getLenis() {
  return instance;
}
