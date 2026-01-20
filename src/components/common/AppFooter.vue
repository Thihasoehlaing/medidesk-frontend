<template>
  <footer class="border-t border-slate-200 bg-white">
    <div class="mx-auto w-full max-w-5xl px-4 py-6 text-xs text-slate-500">
      © {{ year }} MediDesk — Clinical Calm UI
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear();
</script>
