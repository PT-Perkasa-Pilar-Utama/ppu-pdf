import { join } from 'node:path';
import { write, file, $ } from 'bun';

export const cpToLib = async (path: string): Promise<number> => write(join('./lib', path), file(path));
export const exec: (...args: Parameters<typeof $>) => Promise<any> = async (...args) => $(...args).catch((err: $.ShellError) => process.stderr.write(err.stderr as any));
