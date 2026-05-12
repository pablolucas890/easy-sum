import { createInterface } from 'readline/promises';
import { stdin as input, stdout as output } from 'process';

async function main() {
  const rl = createInterface({ input, output });
  let sum = 0;
  let i = 0;

  while (true) {
    const value = await rl.question(i === 0 ? 'Write the number and press enter to sum:\n' : '+');

    if (value === '') break;
    if (isNaN(Number(value)))continue;

    sum += Number(value);
    i++;
  }

  console.log(`__\n${sum}`);
  rl.close();
}

main();