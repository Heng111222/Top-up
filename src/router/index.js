import { createRouter, createWebHistory } from "vue-router";

import HomePage from "../views/HomePage.vue";
import GamePage from "../views/GamePage.vue";
const router = createRouter({
  history: createWebHistory(),

  routes: [

    {
      path: "/",
      name: "home-page",
      component: HomePage,
    },
    {
      path: "/game",
      name: "game-page",
      component: GamePage,
    },
    {
      path: "/login",
      name: "login",
      component: () => import("../views/Login.vue"),
    },
    {
      path: "/register",
      name: "register",
      component: () => import("../views/Register.vue"),
    },
    {
      path: "/upgrade",
      name: "upgrade",
      component: () => import("../views/Upgrade.vue"),
    },
    {
      path: "/contact",
      name: "contact",
      component: () => import("../views/Contact.vue"),
    }
  ],
});

export default router;
