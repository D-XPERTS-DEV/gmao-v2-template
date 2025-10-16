<template>
  <DefaultLayout>
    <div class="space-y-6">
      <!-- Welcome Message -->
      <div class="bg-white rounded-lg p-6">
        <h2 class="text-2xl font-semibold text-gray-800 mb-2">Welcome back 👋</h2>
        <p class="text-gray-600">Here’s what’s happening with your platform today.</p>
      </div>

      <!-- Stat Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="bg-white rounded-lg p-4">
          <p class="text-gray-500 text-sm">Total Users</p>
          <p class="text-2xl font-bold text-gray-800 mt-1">1,256</p>
        </div>

        <div class="bg-white rounded-lg p-4">
          <p class="text-gray-500 text-sm">Active Sessions</p>
          <p class="text-2xl font-bold text-gray-800 mt-1">87</p>
        </div>

        <div class="bg-white rounded-lg p-4">
          <p class="text-gray-500 text-sm">Monthly Revenue</p>
          <p class="text-2xl font-bold text-gray-800 mt-1">$12,430</p>
        </div>

        <div class="bg-white rounded-lg p-4">
          <p class="text-gray-500 text-sm">Support Tickets</p>
          <p class="text-2xl font-bold text-gray-800 mt-1">18</p>
        </div>
      </div>

      <!-- Quick Links -->
      <div class="bg-white rounded-lg p-6">
        <h3 class="text-lg font-medium text-gray-800 mb-3">Quick Links</h3>
        <ul class="space-y-2">
          <li>
            <a
              href="https://vuejs.org/guide/quick-start.html#local"
              target="_blank"
              class="text-primary-600 hover:underline"
            >
              Vue Quick Start Guide
            </a>
          </li>
          <li>
            <a
              href="https://vuejs.org/guide/scaling-up/tooling.html#ide-support"
              target="_blank"
              class="text-primary-600 hover:underline"
            >
              IDE Support for Vue
            </a>
          </li>
          <li>
            <a href="https://vitejs.dev/" target="_blank" class="text-primary-600 hover:underline">
              Learn more about Vite
            </a>
          </li>
        </ul>
      </div>
    </div>
  </DefaultLayout>
</template>

<script setup>
</script>
