<template>
  <!-- Ashley's Only Fans Fee Calculator -->
  <div class="max-w-md mx-auto p-6">
    <h1 class="text-2xl font-bold"> Fees Calculator </h1>
    <!-- Fees Form -->
    <form @submit.prevent="calculateFees" class="space-y-6">
      
      <!-- Client Investment -->
      <div>
        <label for="investment">
          How much would you like to invest?
        </label>
        <input
          id="investment"
          v-model="investment"
          type="text"
          placeholder="0"
          class="w-full p-3 border rounded-lg"
          @input="formatInvestment"
        />
        <p v-if="error" class="text-red-500 text-sm mt-1">{{ error }}</p>
      </div>

      <!-- Planning Fee -->
      <div>
        <label>
          Financial Planning Fee
        </label>

        <!-- Radios -->
        <div class="radio-answers">

          <!-- Single -->
          <div>
            <input
              type="radio"
              id="single"
              v-model="planningFee"
              :value="750"
            />
            <label for="single">Single - £750</label>
          </div>

          <!-- Couple -->
          <div>
            <input
              type="radio"
              id="couple"
              v-model="planningFee"
              :value="995"
            />
            <label for="couple">Couple - £995</label>
          </div>

          <!-- No Thanks -->
          <div>
            <input
              type="radio"
              id="noThanks"
              v-model="planningFee"
              :value="0"
            />
            <label for="noThanks">No Thanks</label>
          </div>
        </div>
      </div>
    </form>

    <!-- Results -->
    <div v-if="calculated" class="mt-8">
      <h2 class="results-heading">Results</h2>
      <!-- Initial Fee -->
      <div class="space-y-3 p-6 bg-gray-50 rounded-lg">
        <div class="flex justify-between">
          <span>Our initial fee</span>
          <span class="font-semibold">£{{ initialFee }}</span>
        </div>

        <!-- Planning Fee -->
        <div class="flex justify-between">
          <span>Financial Planning Fee:</span>
          <span class="font-semibold">£{{ planningFee }}</span>
        </div>

        <!-- Total -->
        <div class="flex justify-between text-lg font-bold pt-3 border-t">
          <span>Total Initial Cost:</span>
          <span class="p-2 bg-pink-300 text-white">£{{ totalInitialCost }}</span>
        </div>

        <!-- Ongoing annual cost -->
        <div class="flex justify-between text-lg">
          <span>Ongoing annual cost</span>
          <span>£{{ ongoingAnnualCost }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const error = ref('')

const investment = ref('')
const planningFee = ref(0)

const calculated = ref(false)

// Taken from Connect Inputs
const pattern = /^\d{1,3}(,\d{3})*$/

const formatInvestment = () => {
  error.value = ''
  let rawValue = investment.value.replace(/[^\d]/g, '')
  
  if (rawValue === '') {
    investment.value = ''
    calculated.value = false
    return
  }
  
  const formatted = rawValue.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  investment.value = formatted
  
  if (!pattern.test(formatted)) {
    error.value = 'Enter a valid amount (e.g., 1,000)'
    calculated.value = false
  } else {
    calculated.value = true
  }
}
// Turn the invest into a Int
const numericInvestment = computed(() => {
  return parseInt(investment.value.replace(/,/g, '')) || 0
})

// Calculate Asset Level
const assetLevel = computed(() => {
  const amount = numericInvestment.value
  if (amount >= 250000) return 1
  if (amount >= 125000) return 2
  return 3
})


// Asset
const assetLevelAmount = computed(() => {
  switch(assetLevel.value) {
    case 1: return 1
    case 2: return 2
    case 3: return 3
    default: return 3
  }
})

// Initial Fee
const initialFee = computed(() => {
  const rate = assetLevelAmount.value / 100
  const fee = numericInvestment.value * rate
  return Math.round(fee).toLocaleString()
})

// Total Initial Cost
const totalInitialCost = computed(() => {
  const rate = assetLevelAmount.value / 100
  const fee = numericInvestment.value * rate
  const total = fee + planningFee.value
  return Math.round(total).toLocaleString()
})

const ongoingAnnualCost = computed(() => {
  const x = numericInvestment.value / 100;
  const total = x * 0.75
  return Math.round(total).toLocaleString()
})

const calculateFees = () => {
  if (pattern.test(investment.value)) {
    calculated.value = true
  }
}
</script>