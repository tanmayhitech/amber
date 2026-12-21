export type LogLevel = 'info' | 'warn' | 'error';

export interface LogEntry {
  readonly level: LogLevel;
  readonly event: string;
  readonly context?: Readonly<Record<string, unknown>>;
}

function writeJsonLog(entry: LogEntry): void {
  const payload = JSON.stringify({
    ts: new Date().toISOString(),
    level: entry.level,
    event: entry.event,
    ...(entry.context ? { context: entry.context } : {}),
  });
  if (entry.level === 'error') {
    console.error(payload);
    return;
  }
  console.warn(payload);
}

export const logger = {
  info(event: string, context?: Readonly<Record<string, unknown>>): void {
    writeJsonLog(context ? { level: 'info', event, context } : { level: 'info', event });
  },
  warn(event: string, context?: Readonly<Record<string, unknown>>): void {
    writeJsonLog(context ? { level: 'warn', event, context } : { level: 'warn', event });
  },
  error(event: string, context?: Readonly<Record<string, unknown>>): void {
    writeJsonLog(context ? { level: 'error', event, context } : { level: 'error', event });
  },
};
