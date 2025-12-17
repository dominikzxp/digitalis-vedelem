import { component$, useContextProvider, Slot } from "@builder.io/qwik";
import { routeLoader$, type RequestHandler } from "@builder.io/qwik-city";
import jsyaml from "js-yaml";

import Navbar from "~/components/furniture/nav";
import Footer from "~/components/furniture/footer";
import { ChecklistContext } from "~/store/checklist-context";
import type { Sections } from "~/types/PSC";

export const useChecklists = routeLoader$(async () => {
  const remoteUrl = 'https://raw.githubusercontent.com/dominikzxpalt/vigilant-garbanzo/refs/heads/main/digitalis-vedelem.yml';
  
  try {
    const res = await fetch(remoteUrl);
    if (res.ok) {
      const text = await res.text();
      const data = jsyaml.load(text) as any;
      
      if (Array.isArray(data)) {
        return data;
      }
      if (data?.sections && Array.isArray(data.sections)) {
        return data.sections;
      }
      if (data?.title && data?.slug) {
        return [data];
      }
      return [];
    }
  } catch (e) {
    console.warn('Failed to fetch checklist', e);
  }
  
  return [];
});

export const onGet: RequestHandler = async ({ cacheControl }) => {
  cacheControl({
    staleWhileRevalidate: 60 * 60 * 24 * 7,
    maxAge: 5,
  });
};

export default component$(() => {
  const checklists = useChecklists();
  useContextProvider(ChecklistContext, checklists);

  return (
    <>
      <Navbar />
      <main class="bg-base-100 min-h-full">
        <Slot />
      </main>
      <Footer />
    </>
  );
});
