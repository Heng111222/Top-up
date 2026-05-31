<script setup>
import {
    LayoutGrid,
    Gamepad2,
    Bot,
    Palette,
    Film,
    Gift
} from 'lucide-vue-next'

const categories = [
    {
        name: 'All Categories',
        count: 10,
        icon: LayoutGrid,
        badge: 'bg-indigo-100 text-indigo-600'
    },
    {
        name: 'Game',
        count: 4,
        icon: Gamepad2,
        badge: 'bg-indigo-100 text-indigo-600'
    },
    {
        name: 'AI',
        count: 2,
        icon: Bot,
        badge: 'bg-indigo-100 text-indigo-600'
    },
    {
        name: 'Design / Video',
        count: 8,
        icon: Palette,
        badge: 'bg-indigo-100 text-indigo-600'
    },
    {
        name: 'Movie / TV',
        count: 7,
        icon: Film,
        badge: 'bg-indigo-100 text-indigo-600'
    },
    {
        name: 'Free Service',
        count: 0,
        icon: Gift,
        badge: 'bg-indigo-100 text-indigo-600'
    }
]
</script>
<template>

    <!-- Hero -->
    <section class="max-w-7xl mx-auto px-6 py-7">

        <div class="grid lg:grid-cols-2 gap-12 items-center">

            <!-- Left Content -->
            <div>

                <span
                    class="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200 text-indigo-700 px-5 py-2 rounded-full text-sm font-medium">
                    🚀 Fast Digital Services
                </span>

                <h1
                    class="text-5xl md:text-6xl font-extrabold mt-6 leading-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">

                    Top Up Game,
                    API Service &
                    Digital Products

                </h1>

                <p class="text-gray-500 text-lg mt-6 leading-8">

                    Trusted platform for Game Top-Up,
                    API Integration, Hosting, VPS,
                    Domains and Web Development.

                </p>

                <div class="flex flex-wrap gap-4 mt-8">

                    <button
                        class="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-indigo-300 hover:scale-102 transition-all duration-300">

                        Start Now

                    </button>

                    <button
                        class="border-2 border-indigo-200 text-indigo-600 px-6 py-3 rounded-full font-bold hover:bg-indigo-50 hover:border-indigo-400 transition-all duration-300">

                        Learn More

                    </button>

                </div>

                <!-- Features -->
                <div class="grid grid-cols-2 gap-4 mt-10">

                    <div class="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">

                        <h3 class="font-bold text-indigo-600">
                            ⚡ Instant Delivery
                        </h3>

                        <p class="text-gray-500 text-sm mt-1">
                            Orders completed in seconds
                        </p>

                    </div>

                    <div class="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">

                        <h3 class="font-bold text-green-600">
                            🔒 Secure Payment
                        </h3>

                        <p class="text-gray-500 text-sm mt-1">
                            100% safe transactions
                        </p>

                    </div>

                </div>

            </div>

            <!-- Right Content -->
            <div class="relative">

                <!-- Glow Effect -->
                <div
                    class="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-300 to-pink-600 blur-3xl opacity-20 rounded-2xl animate-glow">
                </div>

                <!-- Main Image -->
                <div class="relative overflow-hidden rounded-[25px] shadow-2xl">

                    <img src="https://xonmart.com/web/actions/media.php?path=Documents%2Fproduct_images%2Fimages_17824783%2Fimg_17824783_78578615.png"
                        alt="Gaming Setup"
                        class="w-full h-[290px] object-cover hover:scale-108 transition duration-500">

                </div>

                <!-- Floating Card 1 -->
                <div
                    class="absolute top-5 left-5 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl animate-float-slow">

                    <div class="flex items-center gap-3">

                        <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-xl">
                            ⚡
                        </div>

                        <div>
                            <h4 class="text-xl font-bold text-indigo-600">
                                Instant Delivery
                            </h4>

                            <p class="text-gray-500 text-sm">
                                Within seconds
                            </p>
                        </div>

                    </div>

                </div>

                <!-- Floating Card 2 -->
                <div class="absolute bottom-5 right-5 bg-white rounded-2xl p-5 shadow-2xl animate-float-slow">

                    <h3 class="text-2xl font-bold text-indigo-600">
                        50K+
                    </h3>

                    <p class="text-gray-500">
                        Successful Orders
                    </p>

                </div>

                <!-- Floating Card 3 -->
                <div class="absolute top-1/2 -left-5 bg-white rounded-2xl p-4 shadow-xl hidden md:block animate-float">

                    <h3 class="font-bold text-lg text-indigo-600">
                        🎮 Top Up Game
                    </h3>

                    <p class="text-sm text-gray-500">
                        MLBB • FF • PUBG
                    </p>

                </div>

            </div>

        </div>

    </section>

    <!-- Categories -->
    <section class="bg-slate-50 border-y border-slate-100">
        <div class="max-w-7xl mx-auto px-6 py-5">

            <div class="flex flex-wrap gap-3">

                <button v-for="category in categories" :key="category.name"
                    class="group flex items-center gap-2 rounded-full px-4 py-2.5 transition-all duration-300" :class="category.active
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:shadow-xl'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600'
                        ">
                    <component :is="category.icon"
                        class="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />

                    <span class="font-medium whitespace-nowrap">
                        {{ category.name }}
                    </span>

                    <span class="rounded-full px-2 py-0.5 text-xs font-bold"
                        :class="category.active ? 'bg-white/20' : category.badge">
                        {{ category.count }}
                    </span>
                </button>

            </div>

        </div>
    </section>

    <!-- Popular Games -->
    <section class="max-w-7xl mx-auto px-6 py-6">

        <!-- Header -->
        <div class="flex justify-between items-center mb-8">

            <div>
                <h2
                    class="text-4xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                    Popular Games
                </h2>

                <p class="text-gray-500 mt-2">
                    Top up your favorite games instantly
                </p>
            </div>

            <a href="#" class="font-semibold text-indigo-600 hover:text-purple-600 transition">
                View All →
            </a>

        </div>

        <!-- Grid -->
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

            <div
                class="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 flex flex-col">

                <!-- Image -->
                <div class="relative overflow-hidden">

                    <img src="https://cdn.aptoide.com/imgs/c/5/1/c51479a765a17b8f9a9aade1359a4a27_icon.png"
                        class="w-full h-52 object-cover group-hover:scale-110 transition duration-700">

                    <span class="absolute font-bold top-3 left-3 bg-red-600 text-white text-sm px-3 py-1 rounded-full">
                        កំពុងបញ្ចុះតម្លៃ
                    </span>

                </div>

                <!-- Content -->
                <div class="p-4 flex flex-col flex-1">

                    <div>

                        <h3 class="font-bold text-lg group-hover:text-indigo-600 transition">
                            Mobile Legends
                        </h3>

                        <!-- <p class="text-sm text-gray-500 mt-1">
                            Diamond Top Up
                        </p> -->

                        <div class="flex justify-between items-center mt-4">

                            <div>
                                <p class="text-xs text-gray-400">
                                    Starting From
                                </p>

                            </div>

                            <span class="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-medium">
                                Cambodia
                            </span>

                        </div>

                        <div class="flex justify-between items-center mt-4">

                            <span class="text-sm text-gray-500">
                                👥 12,583 Orders
                            </span>

                            <span class="text-xs text-green-500">
                                ● Online
                            </span>

                        </div>

                    </div>

                    <!-- Footer -->
                    <div class="mt-auto pt-3 border-slate-100">

                        <a href="#"
                            class="group/link flex items-center justify-between font-semibold text-indigo-600 hover:text-purple-600">

                            <span>Top Up</span>

                            <svg xmlns="http://www.w3.org/2000/svg"
                                class="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor">

                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M9 5l7 7-7 7" />

                            </svg>

                        </a>

                    </div>

                </div>

            </div>
            <div
                class="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col">

                <!-- Image -->
                <div class="relative overflow-hidden">

                    <img src="https://cdn.aptoide.com/imgs/c/5/1/c51479a765a17b8f9a9aade1359a4a27_icon.png"
                        class="w-full h-52 object-cover group-hover:scale-110 transition duration-700">

                    <span class="absolute font-bold top-3 left-3 bg-red-600 text-white text-sm px-3 py-1 rounded-full">
                        កំពុងបញ្ចុះតម្លៃ
                    </span>

                </div>

                <!-- Content -->
                <div class="p-4 flex flex-col flex-1">

                    <div>

                        <h3 class="font-bold text-lg group-hover:text-indigo-600 transition">
                            Mobile Legends
                        </h3>

                        <!-- <p class="text-sm text-gray-500 mt-1">
                            Diamond Top Up
                        </p> -->

                        <div class="flex justify-between items-center mt-4">

                            <div>
                                <p class="text-xs text-gray-400">
                                    Starting From
                                </p>

                            </div>

                            <span class="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-medium">
                                Indonesia
                            </span>

                        </div>

                        <div class="flex justify-between items-center mt-4">

                            <span class="text-sm text-gray-500">
                                👥 12,583 Orders
                            </span>

                            <span class="text-xs text-green-500">
                                ● Online
                            </span>

                        </div>

                    </div>

                    <!-- Footer -->
                    <div class="mt-auto pt-3 border-slate-100">

                        <a href="#"
                            class="group/link flex items-center justify-between font-semibold text-indigo-600 hover:text-purple-600">

                            <span>Top Up</span>

                            <svg xmlns="http://www.w3.org/2000/svg"
                                class="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor">

                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M9 5l7 7-7 7" />

                            </svg>

                        </a>

                    </div>

                </div>

            </div>
            <div
                class="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col">

                <!-- Image -->
                <div class="relative overflow-hidden">

                    <img src="https://cdn.aptoide.com/imgs/c/5/1/c51479a765a17b8f9a9aade1359a4a27_icon.png"
                        class="w-full h-52 object-cover group-hover:scale-110 transition duration-700">

                    <span class="absolute font-bold top-3 left-3 bg-red-600 text-white text-sm px-3 py-1 rounded-full">
                        កំពុងបញ្ចុះតម្លៃ
                    </span>

                </div>

                <!-- Content -->
                <div class="p-4 flex flex-col flex-1">

                    <div>

                        <h3 class="font-bold text-lg group-hover:text-indigo-600 transition">
                            Mobile Legends
                        </h3>

                        <!-- <p class="text-sm text-gray-500 mt-1">
                            Diamond Top Up
                        </p> -->

                        <div class="flex justify-between items-center mt-4">

                            <div>
                                <p class="text-xs text-gray-400">
                                    Starting From
                                </p>

                            </div>

                            <span class="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-medium">
                                Malaysia
                            </span>

                        </div>

                        <div class="flex justify-between items-center mt-4">

                            <span class="text-sm text-gray-500">
                                👥 12,583 Orders
                            </span>

                            <span class="text-xs text-green-500">
                                ● Online
                            </span>

                        </div>

                    </div>

                    <!-- Footer -->
                    <div class="mt-auto pt-3 border-slate-100">

                        <a href="#"
                            class="group/link flex items-center justify-between font-semibold text-indigo-600 hover:text-purple-600">

                            <span>Top Up</span>

                            <svg xmlns="http://www.w3.org/2000/svg"
                                class="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor">

                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M9 5l7 7-7 7" />

                            </svg>

                        </a>

                    </div>

                </div>

            </div>
            <div
                class="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col">

                <!-- Image -->
                <div class="relative overflow-hidden">

                    <img src="https://cdn.aptoide.com/imgs/c/5/1/c51479a765a17b8f9a9aade1359a4a27_icon.png"
                        class="w-full h-52 object-cover group-hover:scale-110 transition duration-700">

                    <span class="absolute font-bold top-3 left-3 bg-red-600 text-white text-sm px-3 py-1 rounded-full">
                        កំពុងបញ្ចុះតម្លៃ
                    </span>

                </div>

                <!-- Content -->
                <div class="p-4 flex flex-col flex-1">

                    <div>

                        <h3 class="font-bold text-lg group-hover:text-indigo-600 transition">
                            Mobile Legends
                        </h3>

                        <!-- <p class="text-sm text-gray-500 mt-1">
                            Diamond Top Up
                        </p> -->

                        <div class="flex justify-between items-center mt-4">

                            <div>
                                <p class="text-xs text-gray-400">
                                    Starting From
                                </p>

                            </div>

                            <span class="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-medium">
                                Philippines
                            </span>

                        </div>

                        <div class="flex justify-between items-center mt-4">

                            <span class="text-sm text-gray-500">
                                👥 12,583 Orders
                            </span>

                            <span class="text-xs text-green-500">
                                ● Online
                            </span>

                        </div>

                    </div>

                    <!-- Footer -->
                    <div class="mt-auto pt-3 border-slate-100">

                        <a href="#"
                            class="group/link flex items-center justify-between font-semibold text-indigo-600 hover:text-purple-600">

                            <span>Top Up</span>

                            <svg xmlns="http://www.w3.org/2000/svg"
                                class="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor">

                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M9 5l7 7-7 7" />

                            </svg>

                        </a>

                    </div>

                </div>

            </div>
            <div
                class="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col">

                <!-- Image -->
                <div class="relative overflow-hidden">

                    <img src="https://cdn.aptoide.com/imgs/c/5/1/c51479a765a17b8f9a9aade1359a4a27_icon.png"
                        class="w-full h-52 object-cover group-hover:scale-110 transition duration-700">

                    <span class="absolute font-bold top-3 left-3 bg-red-600 text-white text-sm px-3 py-1 rounded-full">
                        កំពុងបញ្ចុះតម្លៃ
                    </span>

                </div>

                <!-- Content -->
                <div class="p-4 flex flex-col flex-1">

                    <div>

                        <h3 class="font-bold text-lg group-hover:text-indigo-600 transition">
                            Mobile Legends
                        </h3>

                        <!-- <p class="text-sm text-gray-500 mt-1">
                            Diamond Top Up
                        </p> -->

                        <div class="flex justify-between items-center mt-4">

                            <div>
                                <p class="text-xs text-gray-400">
                                    Starting From
                                </p>

                            </div>

                            <span class="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-medium">
                                Singapore
                            </span>

                        </div>

                        <div class="flex justify-between items-center mt-4">

                            <span class="text-sm text-gray-500">
                                👥 12,583 Orders
                            </span>

                            <span class="text-xs text-green-500">
                                ● Online
                            </span>

                        </div>

                    </div>

                    <!-- Footer -->
                    <div class="mt-auto pt-3 border-slate-100">

                        <a href="#"
                            class="group/link flex items-center justify-between font-semibold text-indigo-600 hover:text-purple-600">

                            <span>Top Up</span>

                            <svg xmlns="http://www.w3.org/2000/svg"
                                class="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor">

                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M9 5l7 7-7 7" />

                            </svg>

                        </a>

                    </div>

                </div>

            </div>

        </div>

    </section>

    <!-- Promotion -->
    <section class="max-w-7xl mx-auto px-6 py-8">

        <div class="relative overflow-hidden rounded-3xl h-90 shadow-2xl">
            <!-- Background Images Carousel -->
            <div class="absolute inset-0 flex animate-slide">
                <img src="https://dynashopkh.com/assets/uploads/promotionBanner/69b938c4daf641773746372.jpeg"
                    alt="Promotion 1" class="w-full h-full object-cover flex-shrink-0" />
                <img src="https://img.cocodp.com/images/admin/setting/cocodp-pubg-mayii-banner.jpg?x-oss-process=image/format,webp"
                    alt="Promotion 2" class="w-full h-full object-cover flex-shrink-0" />
                <img src="https://rapidasiagame.com/admin/uploads/69f41c55d0e77.png" alt="Promotion 3"
                    class="w-full h-full object-cover flex-shrink-0" />
            </div>

            <!-- Overlay -->

            <!-- Content -->
            <div class="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6">
                <h2 class="text-5xl md:text-6xl font-bold mb-4">
                    🎉 30% OFF Promotion
                </h2>

                <p class="text-lg md:text-xl max-w-2xl mb-8">
                    Special discount for all digital services this month. Limited time offer!
                </p>

            </div>

            <!-- Carousel Indicators -->
            <div class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                <div class="w-2 h-2 bg-white/50 rounded-full"></div>
                <div class="w-2 h-2 bg-white/50 rounded-full"></div>
                <div class="w-2 h-2 bg-white/50 rounded-full"></div>
            </div>
        </div>

    </section>

    <!-- Floating Support Chat -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div class="mb-10 text-center">

            <h2
                class="text-3xl md:text-4xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">

                ហ្គេមពេញនិយម

            </h2>

            <p class="text-slate-500 mt-3">
                បញ្ចូលលុយហ្គេមដែលអ្នកចូលចិត្តបានភ្លាមៗ
            </p>

        </div>

    </section>

</template>

<style>
/* Float Animation */
@keyframes float {

    0%,
    100% {
        transform: translateY(0px);
    }

    50% {
        transform: translateY(-15px);
    }
}

/* Fade Up */
@keyframes fadeUp {
    from {
        opacity: 0;
        transform: translateY(40px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Pulse Glow */
@keyframes glow {

    0%,
    100% {
        box-shadow: 0 0 20px rgba(99, 102, 241, .2);
    }

    50% {
        box-shadow: 0 0 40px rgba(99, 102, 241, .5);
    }
}

.animate-float {
    animation: float 3s ease-in-out infinite;
}

.animate-float-slow {
    animation: float 5s ease-in-out infinite;
}

.animate-fade-up {
    animation: fadeUp .8s ease-out forwards;
}

.animate-glow {
    animation: glow 2s ease-in-out infinite;
}

.delay-1 {
    animation-delay: .2s;
}

.delay-2 {
    animation-delay: .5s;
}
</style>

<style>
@keyframes slide {
    0% {
        transform: translateX(0);
    }

    20% {
        transform: translateX(0);
    }

    30% {
        transform: translateX(-100%);
    }

    50% {
        transform: translateX(-100%);
    }

    60% {
        transform: translateX(-200%);
    }

    80% {
        transform: translateX(-200%);
    }

    100% {
        transform: translateX(0);
    }
}

.animate-slide {
    animation: slide 12s infinite;
}
</style>