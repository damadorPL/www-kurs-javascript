// TODO: Klasa ConfigError jest gotowa poniżej - zaimplementuj funkcję loadPort(raw) zgodnie z Ćwiczeniem 6.
export class ConfigError extends Error {
  constructor(key, message, options) {
    super(message, options);
    this.name = 'ConfigError';
    this.key = key;
  }
}

export function loadPort(raw) {
  throw new Error('TODO: implement loadPort');
}
