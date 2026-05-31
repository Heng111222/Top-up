<template>
    <!-- Pricing -->
    <section class="max-w-7xl mx-auto px-6 py-20">

        <div class="text-center mb-12">
            <h2 class="text-4xl font-bold">
                Pricing Plans
            </h2>
        </div>

        <div class="grid md:grid-cols-3 gap-8">

            <div class="bg-white rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all duration">
                <h3 class="text-2xl font-bold">Starter</h3>
                <div class="text-5xl font-bold mt-4">$9</div>
                <p class="text-gray-500 mt-2 text-sm">Per month, billed monthly</p>

                <ul class="mt-6 space-y-3 text-sm">
                    <li class="flex items-center gap-2">
                        <span class="text-indigo-600">✓</span> Up to 100 transactions
                    </li>
                    <li class="flex items-center gap-2">
                        <span class="text-indigo-600">✓</span> Basic support
                    </li>
                    <li class="flex items-center gap-2">
                        <span class="text-indigo-600">✓</span> API access
                    </li>
                    <li class="flex items-center gap-2">
                        <span class="text-gray-300">✗</span> <span class="text-gray-400">Priority support</span>
                    </li>
                    <li class="flex items-center gap-2">
                        <span class="text-gray-300">✗</span> <span class="text-gray-400">Analytics dashboard</span>
                    </li>
                </ul>

                <button
                    class="w-full mt-8 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl transition-all duration-300 hover:shadow-lg">
                    Buy Now
                </button>
            </div>

            <div
                class="bg-indigo-600 text-white rounded-3xl p-8 shadow-xl scale-105 hover:scale-110 transition-all duration-300 hover:shadow-2xl relative">
                <div
                    class="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-indigo-500 text-white px-4 py-1 rounded-full text-xs font-bold">
                    MOST POPULAR
                </div>
                <h3 class="text-2xl font-bold">Professional</h3>
                <div class="text-5xl font-bold mt-4">$29</div>
                <p class="text-indigo-100 mt-2 text-sm">Per month, billed monthly</p>

                <ul class="mt-6 space-y-3 text-sm">
                    <li class="flex items-center gap-2">
                        <span class="text-yellow-300">✓</span> Up to 10,000 transactions
                    </li>
                    <li class="flex items-center gap-2">
                        <span class="text-yellow-300">✓</span> Priority support
                    </li>
                    <li class="flex items-center gap-2">
                        <span class="text-yellow-300">✓</span> Advanced API
                    </li>
                    <li class="flex items-center gap-2">
                        <span class="text-yellow-300">✓</span> Analytics dashboard
                    </li>
                    <li class="flex items-center gap-2">
                        <span class="text-yellow-300">✓</span> Dedicated account manager
                    </li>
                </ul>

                <button
                    class="w-full mt-8 bg-white text-indigo-600 hover:bg-slate-50 py-3 rounded-xl transition-all duration-300 hover:shadow-lg font-bold">
                    Buy Now
                </button>
            </div>

            <div
                class="bg-white rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <h3 class="text-2xl font-bold">Enterprise</h3>
                <div class="text-5xl font-bold mt-4">$99</div>
                <p class="text-gray-500 mt-2 text-sm">Per month, custom billing</p>

                <ul class="mt-6 space-y-3 text-sm">
                    <li class="flex items-center gap-2">
                        <span class="text-indigo-600">✓</span> Unlimited transactions
                    </li>
                    <li class="flex items-center gap-2">
                        <span class="text-indigo-600">✓</span> 24/7 priority support
                    </li>
                    <li class="flex items-center gap-2">
                        <span class="text-indigo-600">✓</span> Custom API solutions
                    </li>
                    <li class="flex items-center gap-2">
                        <span class="text-indigo-600">✓</span> Advanced analytics & reporting
                    </li>
                    <li class="flex items-center gap-2">
                        <span class="text-indigo-600">✓</span> Dedicated infrastructure
                    </li>
                </ul>

                <button
                    class="w-full mt-8 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl transition-all duration-300 hover:shadow-lg">
                    Buy Now
                </button>
            </div>

        </div>

    </section>
</template>