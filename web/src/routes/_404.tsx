import { component$ } from '@builder.io/qwik';

export default component$(() => {
  return (
    <div>
      <h1>404 - Az oldal nem található</h1>
      <p>A keresett oldal nem létezik.</p>
      <a href="/">Vissza a főoldalra</a>
    </div>
  );
});
