import { createRouter, createWebHashHistory } from 'vue-router'
import Inicio    from '../views/Inicio.vue'
import Nosotros  from '../views/Nosotros.vue'
import Catalogo  from '../views/Catalogo.vue'
import Carrito   from '../views/Carrito.vue'
import Admin     from '../views/Admin.vue'

const routes = [
  { path: '/',          name: 'Inicio',   component: Inicio   },
  { path: '/nosotros',  name: 'Nosotros', component: Nosotros },
  { path: '/catalogo',  name: 'Catalogo', component: Catalogo },
  { path: '/carrito',   name: 'Carrito',  component: Carrito  },
  { path: '/admin',     name: 'Admin',    component: Admin    },
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})
