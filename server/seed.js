import { resetStore } from "./store.js";

const store = resetStore();
console.log(`Seeded Mingalar Tutor for ${store.studentName} with ${store.history.length} quiz records.`);
