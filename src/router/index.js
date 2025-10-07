import {createRouter, createWebHistory} from 'vue-router';
import Home from "../shared/presentation/views/home.vue";
import publishingRoutes from "../publishing/presentation/publishing-routes.js";
const about = () => import("../shared/presentation/views/about.vue");
const pageNotFound = () => import("../shared/presentation/views/page-not-found.vue");

const routes = [
    { path: '/home', name: 'home', component: Home, meta: {title: 'Home'} },
    { path: '/about', name: 'about', component: about, meta: {title: 'About'} },
    { path: '/', redirect: '/home' },
    { path: '/publishing', name: 'publishing',  children: publishingRoutes },
    { path: '/:pathMatch(.*)*', name: 'pageNotFound', component: pageNotFound, meta: {title: 'Page Not Found'} },
];

const router = createRouter({
    history: createWebHistory(""),
    routes: routes
    }
);

router.beforeEach((to, from, next) => {
    console.log(`Navigate from ${from.name} to ${to.name}`);
    let baseTitle = 'Acme Learning Center';

    document.title = `${baseTitle} - ${to.meta['title'] }`;
    next();
});

export default router;