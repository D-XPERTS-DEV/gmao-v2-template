import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore, useSettingsCurrencyStore } from '@/store';

import AuthRoutes from './auth';
import SettingsRoutes from './settings';

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: () => import('@/views/Dashboard.vue'),
    meta: { title: 'dashboard.pageTitle', auth: true },
  },
  ...AuthRoutes,
  ...SettingsRoutes,
  {
    path: '/not-authorized',
    component: () => import('@/views/errors/NotAuthorizedPage.vue'),
    name: 'not-authorized',
    meta: {
      title: 'notAuthorized.pageTitle',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/views/errors/NotFoundPage.vue'),
    name: 'not-found',
    meta: {
      title: 'notFound.pageTitle',
    },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { left: 0, top: 0 };
  },
  routes,
});

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore();
  const currencyStore = useSettingsCurrencyStore();

  const publicPages = ['login', 'forgot-password', 'reset-password'];
  const requiresAuth = to.matched.some((record) => record.meta.auth);
  const requiredPermissions = to.meta.requiredPermissions || [];

  try {
    // Check user only if app not initialized
    if (!authStore.isInitialized) {
      await authStore.checkUser();
    }

    if (!currencyStore.defaultCurrency) {
      await currencyStore.getDefaultCurrency();
    }
    
  } catch (error) {
    console.warn('User session could not be restored.', error);
  }

  // If route requires auth and user is not authenticated
  if (requiresAuth && !authStore.isAuthenticated) {
    return next({
      name: 'login',
      query: { redirect: to.fullPath },
    });
  }

  // If user is authenticated but tries to access a public page
  if (!requiresAuth && publicPages.includes(to.name) && authStore.isAuthenticated) {
    return next({ name: 'dashboard' });
  }

  // If route requires specific permissions
  if (requiredPermissions.length > 0 && authStore.isAuthenticated) {
    const userPermissions = authStore.user?.permissions || [];

    const hasAnyPermission = requiredPermissions.some((permission) =>
      userPermissions.includes(permission)
    );

    if (!hasAnyPermission) {
      return next({ name: 'not-authorized' });
    }
  }

  next();
});

export default router;
