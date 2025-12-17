import { component$, useStyles$ } from "@builder.io/qwik";
import {
  QwikCityProvider,
  RouterOutlet,
  ServiceWorkerRegister,
} from "@builder.io/qwik-city";
import { RouterHead } from "./components/router-head/router-head";

import tailwind from './styles/tailwind.css?inline';

import "./styles/global.css";

export default component$(() => {

  useStyles$(tailwind);

  return (
    <QwikCityProvider>
      <head>
        <meta charSet="utf-8" />
        <link rel="manifest" href="/manifest.json" />
        <RouterHead />
        <ServiceWorkerRegister />
      </head>
      <body lang="hu" data-theme="dark" class="flex flex-col justify-between min-h-screen">
        <RouterOutlet />
      </body>
    </QwikCityProvider>
  );
});
