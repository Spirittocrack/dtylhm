// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { assertNoLeakIntoDevelopment } from './database-guard';

export default async function globalTeardown() {
  await assertNoLeakIntoDevelopment();
}
