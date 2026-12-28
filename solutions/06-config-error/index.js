export class ConfigError extends Error {
  constructor(key, message, options) {
    super(message, options);
    this.name = 'ConfigError';
    this.key = key;
  }
}

export function loadPort(raw) {
  try {
    const data = JSON.parse(raw);
    if (!Number.isInteger(data.port)) {
      throw new ConfigError('port', 'port musi być liczbą całkowitą');
    }
    return data.port;
  } catch (err) {
    if (err instanceof ConfigError) throw err;
    throw new ConfigError('json', 'nieprawidłowy JSON konfiguracji', {
      cause: err,
    });
  }
}
