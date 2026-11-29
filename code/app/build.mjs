import { copyFile, cp, mkdir, rm } from 'node:fs/promises';

// Keep app.js a classic script because the HTML uses inline event handlers.
const output = new URL('./dist/', import.meta.url);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(new URL('./public/', import.meta.url), output, { recursive: true });
for (const file of ['index.html', 'app.js', 'styles.css']) {
  await copyFile(new URL(file, import.meta.url), new URL(file, output));
}
