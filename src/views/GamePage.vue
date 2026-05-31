<template>
  <!-- Banner -->
  <div class="max-w-7xl mx-auto p-6">
    <section class="relative h-90 rounded-3xl overflow-hidden">
      <img src="https://wallpapers.com/images/hd/youtube-banner-gaming-a31n9039v7ohid82.jpg"
        class="w-full h-full object-cover" />

      <div class="absolute inset-0 bg-black/60"></div>

      <div class="absolute bottom-8 left-8 flex items-center gap-5">
        <img src="https://cdn.aptoide.com/imgs/c/5/1/c51479a765a17b8f9a9aade1359a4a27_icon.png"
          class="w-22 h-22 rounded-3xl border-2 border-violet-400" />

        <div class="animate-fade-up">
          <h1
            class="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Mobile Legends
          </h1>

          <p
            class="text-sm sm:text-base md:text-lg font-medium bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent mt-1">
            Fast & Secure Top Up
          </p>
        </div>
      </div>
    </section>
  </div>

  <div class="max-w-7xl mx-auto p-6">

    <div class="grid lg:grid-cols-3 gap-8">

      <!-- Left -->
      <div class="lg:col-span-2 space-y-6">

        <!-- User ID -->
        <div class="bg-white rounded-3xl p-6 shadow-sm">
          <h2 class="font-bold text-2xl mb-4">
            Enter User Information
          </h2>

          <div class="grid md:grid-cols-2 gap-4">

            <!-- User ID -->
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">
                User ID
              </label>

              <input type="text" placeholder="Enter User ID" class="w-full px-4 py-3
               border border-slate-300
               rounded-xl
               bg-white
               text-slate-700
               placeholder:text-slate-400
               focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
            </div>

            <!-- Zone ID -->
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">
                Zone ID
              </label>

              <input type="text" placeholder="Enter Zone ID" class="w-full px-4 py-3
               border border-slate-300
               rounded-xl
               bg-white
               text-slate-700
               placeholder:text-slate-400
               focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
            </div>

          </div>

          <!-- Note -->
          <div class="mt-4 rounded-2xl bg-green-50 border-1 border-green-200 p-4">
            <p class="text-sm text-green-500">
              <i class="fas fa-info-circle text-green-500 text-md me-1"></i> Please enter your User ID and Zone ID correctly before selecting a package.
            </p>
          </div>
        </div>

        <!-- Package -->
        <div class="bg-white rounded-3xl p-6 shadow-sm">
          <h2 class="font-bold text-xl mb-5">
            Select Package
          </h2>

          <div class="grid md:grid-cols-3 gap-5">

            <button v-for="item in packages" :key="item.id" class="border-2 border-slate-200 rounded-2xl p-4
              hover:border-2
              hover:border-indigo-500
              hover:bg-indigo-50
              transition-all duration-200 py-10">
              <h3 class="font-bold">
                {{ item.diamond }}
              </h3>

              <p class="text-indigo-600 font-semibold">
                ${{ item.price }}
              </p>
            </button>

          </div>
        </div>

        <!-- Payment -->
        <div class="bg-white rounded-3xl p-6 shadow-sm">
          <h2 class="font-bold text-xl mb-5">
            Payment Method
          </h2>

          <div class="grid md:grid-cols-2 gap-4">

            <button class="border font-bold border-slate-300 rounded-xl p-4">
              ABA Pay
            </button>

            <button class="border font-bold border-slate-300 rounded-xl p-4">
              ACLEDA
            </button>

            <button class="border font-bold border-slate-300 rounded-xl p-4">
              Wing Bank
            </button>

            <button class="border font-bold border-slate-300 rounded-xl p-4">
              KHQR
            </button>

          </div>
        </div>

      </div>

      <!-- Right -->
      <div>
        <div class="sticky top-6 overflow-hidden rounded-2xl bg-white shadow-lg border border-slate-200">

          <!-- Header -->
          <!-- <div class="bg-white border-b border-b-white from-indigo-600 to-violet-600 p-5">
            <h2 class="text-xl font-bold text-indigo-600">
              Order Summary
            </h2>

            <p class="text-indigo-600 text-sm mt-1">
              Review your purchase before checkout
            </p>
          </div> -->

          <!-- Body -->
          <div class="p-6">

            <!-- Game -->
            <div class="flex items-center gap-4 pb-5 border-b border-slate-200">

              <img src="https://cdn.aptoide.com/imgs/c/5/1/c51479a765a17b8f9a9aade1359a4a27_icon.png" alt=""
                class="w-14 h-14 rounded-2xl">

              <div>
                <h3 class="font-bold text-slate-800">
                  Mobile Legends
                </h3>

                <p class="text-sm text-slate-500">
                  Fast & Secure Top Up
                </p>
              </div>

            </div>

            <!-- Details -->
            <div class="space-y-4 py-5">

              <div class="flex justify-between">
                <span class="text-slate-500">
                  Package
                </span>

                <span class="font-medium text-slate-800">
                  86 Diamonds
                </span>
              </div>

              <div class="flex justify-between">
                <span class="text-slate-500">
                  User ID
                </span>

                <span class="font-medium text-slate-800">
                  123456789
                </span>
              </div>

              <div class="flex justify-between">
                <span class="text-slate-500">
                  Zone ID
                </span>

                <span class="font-medium text-slate-800">
                  1234
                </span>
              </div>

              <div class="flex justify-between">
                <span class="text-slate-500">
                  Payment
                </span>

                <span class="font-medium text-slate-800">
                  ABA Pay
                </span>
              </div>

            </div>

            <!-- Price -->
            <div class="rounded-2xl bg-slate-50 border border-slate-200 p-4">

              <div class="flex justify-between mb-2">
                <span class="text-slate-500">
                  Subtotal
                </span>

                <span>
                  $1.99
                </span>
              </div>

              <div class="flex justify-between mb-2">
                <span class="text-slate-500">
                  Service Fee
                </span>

                <span>
                  $0.00
                </span>
              </div>

              <div class="border-t border-dashed border-slate-300 my-3"></div>

              <div class="flex justify-between">
                <span class="font-bold text-lg">
                  Total
                </span>

                <span class="font-bold text-2xl text-indigo-600">
                  $1.99
                </span>
              </div>

            </div>

            <!-- Security -->
            <div class="mt-4 flex items-center gap-2 rounded-xl bg-green-50 p-3 border border-green-200">
              <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>

              <span class="text-sm text-green-700">
                Secure payment protected
              </span>
            </div>

            <!-- Button -->
            <button
              class="w-full mt-5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-3 rounded-2xl font-bold text-xl hover:scale-[1.02] transition-all duration-200 shadow-lg">
              Buy Now
            </button>

          </div>

        </div>
      </div>

    </div>

  </div>

</template>
<script setup>

const packages = [
  { id: 1, diamond: '86 Diamonds', price: 1.99 },
  { id: 2, diamond: '172 Diamonds', price: 3.99 },
  { id: 3, diamond: '257 Diamonds', price: 5.99 },
  { id: 4, diamond: '706 Diamonds', price: 14.99 },
  { id: 5, diamond: 'Weekly Pass', price: 1.49 },
  { id: 6, diamond: 'Monthly Pass', price: 8.99 }
]
</script>
