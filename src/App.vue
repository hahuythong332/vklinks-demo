<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <div class="container mx-auto px-4 py-16">
      <div class="max-w-4xl mx-auto">
        <header class="text-center mb-12">
          <h1 class="text-5xl font-bold text-gray-800 mb-4">
            VKLinks Demo
          </h1>
          <p class="text-xl text-gray-600">
            Vue.js + Tailwind CSS Project
          </p>
        </header>

        <div class="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            Welcome to your Vue.js app!
          </h2>
          <p class="text-gray-600 mb-6">
            This is a starter template with Vue 3 and Tailwind CSS configured and ready to use.
          </p>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="bg-blue-50 p-6 rounded-lg">
              <h3 class="text-lg font-semibold text-blue-800 mb-2">
                Vue.js 3
              </h3>
              <p class="text-blue-600 text-sm">
                Progressive JavaScript framework for building user interfaces
              </p>
            </div>
            
            <div class="bg-indigo-50 p-6 rounded-lg">
              <h3 class="text-lg font-semibold text-indigo-800 mb-2">
                Tailwind CSS
              </h3>
              <p class="text-indigo-600 text-sm">
                Utility-first CSS framework for rapid UI development
              </p>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-lg p-8">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            Counter Example
          </h2>
          <div class="flex items-center gap-4">
            <button
              @click="decrement"
              class="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-lg transition-colors"
            >
              -
            </button>
            <span class="text-3xl font-bold text-gray-800 min-w-[60px] text-center">
              {{ count }}
            </span>
            <button
              @click="increment"
              class="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg transition-colors"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const count = ref(0)

const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}
</script>

