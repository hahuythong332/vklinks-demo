<template>
  <div class="relative w-full h-full">
    <Line :data="chartData" :options="chartOptions" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const props = defineProps({
  labels: {
    type: Array,
    required: true
  },
  datasets: {
    type: Array,
    required: true
  },
  title: {
    type: String,
    default: ''
  },
  fill: {
    type: Boolean,
    default: false
  }
})

const chartData = computed(() => ({
  labels: props.labels,
  datasets: props.datasets.map(dataset => ({
    ...dataset,
    fill: props.fill,
    tension: 0.4
  }))
}))

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
    },
    title: {
      display: !!props.title,
      text: props.title
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          const value = context.parsed.y
          if (value >= 1000000000) {
            return (value / 1000000000).toFixed(1) + 'B VNĐ'
          } else if (value >= 1000000) {
            return (value / 1000000).toFixed(1) + 'M VNĐ'
          }
          return value.toLocaleString('vi-VN') + ' VNĐ'
        }
      }
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: function(value) {
          if (value >= 1000000000) {
            return (value / 1000000000).toFixed(1) + 'B'
          } else if (value >= 1000000) {
            return (value / 1000000).toFixed(1) + 'M'
          }
          return value
        }
      }
    }
  }
}))
</script>

