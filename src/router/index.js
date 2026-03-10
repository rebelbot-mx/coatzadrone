import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'
import { useAuthStore } from '../stores/auth'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/login',
            name: 'Login',
            component: () => import('../views/LoginView.vue'),
            meta: { requiresGuest: true }
        },
        {
            path: '/',
            component: MainLayout,
            redirect: '/operations',
            meta: { requiresAuth: true },
            children: [
                {
                    path: 'operations',
                    name: 'Operations',
                    component: () => import('../views/OperationsView.vue')
                },
                {
                    path: 'operations/:id',
                    name: 'OperationDetail',
                    component: () => import('../views/OperationDetailView.vue')
                }
            ]
        }
    ]
})

// Navigation Guard for Authentication
router.beforeEach((to, from, next) => {
    const authStore = useAuthStore()
    const isAuthenticated = authStore.isAuthenticated

    if (to.meta.requiresAuth && !isAuthenticated) {
        next({ name: 'Login', query: { redirect: to.fullPath } })
    } else if (to.meta.requiresGuest && isAuthenticated) {
        next({ name: 'Operations' })
    } else {
        next()
    }
})

export default router
