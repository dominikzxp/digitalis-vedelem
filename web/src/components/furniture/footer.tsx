import { component$ } from "@builder.io/qwik";

export default component$(() => {

  const authorLink = 'https://t.me/dominikzxp';

  return (
  <footer class="footer footer-center px-4 py-2 mt-4 text-base-content bg-base-200 bg-opacity-25">
    <aside>
      <p>© <a href={authorLink} class="link link-primary">Dominik</a> 2025</p>
    </aside>
  </footer>
  );
});
