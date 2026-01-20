import { createRouter, createWebHistory } from "vue-router";

import HomePage from "@/pages/HomePage.vue";
import ChatPage from "@/pages/ChatPage.vue";

const routes = [
  { path: "/", name: "home", component: HomePage },
  { path: "/chat", name: "chat", component: ChatPage },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
