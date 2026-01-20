<template>
  <div class="min-h-screen flex flex-col bg-slate-50">
    <AppNavbar />

    <!-- main grows to push footer down -->
    <main class="flex-1 mx-auto w-full max-w-5xl px-4 py-6">
      <slot />
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import AppNavbar from "@/components/common/AppNavbar.vue";
import AppFooter from "@/components/common/AppFooter.vue";
</script>
