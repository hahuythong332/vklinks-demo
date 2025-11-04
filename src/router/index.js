import { createRouter, createWebHistory } from 'vue-router'
import DashboardLayout from '../layouts/DashboardLayout.vue'

const routes = [
  {
    path: '/',
    component: DashboardLayout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('../views/Dashboard.vue')
      },
      {
        path: 'crm',
        name: 'CRM',
        component: () => import('../views/CRM/CRMIndex.vue'),
        children: [
          {
            path: '',
            name: 'CRMList',
            component: () => import('../views/CRM/CRMList.vue')
          },
          {
            path: 'customers',
            name: 'CRMCustomers',
            component: () => import('../views/CRM/CRMCustomers.vue')
          },
          {
            path: 'opportunities',
            name: 'CRMOpportunities',
            component: () => import('../views/CRM/CRMOpportunities.vue')
          },
          {
            path: 'notes',
            name: 'CRMNotes',
            component: () => import('../views/CRM/CRMNotes.vue')
          },
          {
            path: 'reports',
            name: 'CRMReports',
            component: () => import('../views/CRM/CRMReports.vue')
          }
        ]
      },
      {
        path: 'departments',
        name: 'Departments',
        component: () => import('../views/Departments/DepartmentIndex.vue'),
        children: [
          {
            path: '',
            name: 'DepartmentOverview',
            component: () => import('../views/Departments/DepartmentOverview.vue')
          },
          {
            path: 'kinh-doanh',
            name: 'DepartmentSales',
            component: () => import('../views/Departments/DepartmentSales.vue')
          },
          {
            path: 'dao-tao',
            name: 'DepartmentTraining',
            component: () => import('../views/Departments/DepartmentTraining.vue')
          },
          {
            path: 'ke-toan',
            name: 'DepartmentAccounting',
            component: () => import('../views/Departments/DepartmentAccounting.vue')
          }
        ]
      },
      {
        path: 'branches',
        name: 'Branches',
        component: () => import('../views/Branches/BranchIndex.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

