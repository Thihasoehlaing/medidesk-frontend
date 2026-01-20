<template>
  <header class="sticky top-0 z-20 border-b border-slate-200 bg-white/70 backdrop-blur">
    <div class="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3">
      <router-link to="/" class="flex items-center gap-2">
        <img
          src="/logo.png"
          alt="MediDesk"
          class="h-12 w-auto"
          draggable="false"
        />
      </router-link>

      <nav class="flex items-center gap-2 text-sm">
        <router-link
          to="/"
          class="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100"
          :class="linkClass('/')"
        >
          Home
        </router-link>

        <router-link
          to="/chat"
          class="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100"
          :class="linkClass('/chat')"
        >
          Chat
        </router-link>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { useRoute } from "vue-router";

const route = useRoute();

function linkClass(path) {
  return route.path === path
    ? "bg-slate-100 text-slate-900"
    : "";
}
</script>
