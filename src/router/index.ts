import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";

// // Import your views
import LoginView from "../views/LoginView.vue";
import RegisterView from "../views/RegisterView.vue";
import DashboardView from "@/views/DashboardView.vue";
import { useAuthStore } from "@/store/useAuthStore";
import DashboardLayouts from "@/layouts/DashboardLayouts.vue";

// Define routes
const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "Login",
    component: LoginView,
  },
  {
    path: "/register",
    name: "Register",
    component: RegisterView,
  },

  {
    path: "/",
    name: "Dashboard",
    component: DashboardLayouts,
    meta: { requiresAuth: true },
    children: [
      {
        path: "/dashboard",
        name: "DashboardHome",
        component: DashboardView,
      },
      {
        path: "/menu-2",
        name: "DashboardMenu2",
        component: DashboardView,
      },
      {
        path: "/menu-3",
        name: "DashboardMenu3",
        component: DashboardView,
      },
      {
        path: "/menu-4",
        name: "DashboardMenu4",
        component: DashboardView,
      },
      {
        path: "/menu-5",
        name: "DashboardMenu5",
        component: DashboardView,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, _, next) => {
  const auth = useAuthStore();
  const token = auth.token;

  if (to.meta.requiresAuth && !token) {
    next({ name: "Login" });
  } else {
    if (!to.meta.requiresAuth && token) {
      next({ name: "DashboardHome" });
    } else {
      next();
    }
  }
});

export default router;
