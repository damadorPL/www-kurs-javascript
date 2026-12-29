export class ConfigError extends Error {
  constructor(key, message, options) {
    super(message, options);
    this.name = 'ConfigError';
    this.key = key;
  }
}

export function loadPort(raw) {
  let data;
  try {
    data = JSON.parse(raw);
  } catch (err) {
    throw new ConfigError('json', 'nieprawidłowy JSON konfiguracji', {
      cause: err,
    });
  }
  if (!data || typeof data !== 'object' || !Number.isInteger(data.port) || data.port < 1 || data.port > 65535) {
    throw new ConfigError('port', 'port musi być liczbą całkowitą z zakresu 1-65535');
  }
  return data.port;
}
