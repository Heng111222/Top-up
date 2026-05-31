<template>
    <!-- Navbar -->
    <nav
        class="sticky top-0 z-50 bg-white/40 backdrop-blur-xl border-b border-slate-100/50 transition-all duration-300">

        <div class="max-w-7xl mx-auto px-6">
            <div class="flex items-center justify-between h-18">

                <div class="flex items-center gap-3">
                    <div
                        class="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
                        KH
                    </div>
                    <h1 class="font-bold text-xl">
                        KH Service
                    </h1>
                </div>

                <div class="hidden md:flex items-center gap-8">
                    <router-link to="/"
                        class="hover:text-indigo-600 font-bold transition-colors duration-200">Home</router-link>
                    <router-link to="/game"
                        class="hover:text-indigo-600 font-bold transition-colors duration-200">Games</router-link>
                    <router-link to="/upgrade"
                        class="hover:text-indigo-600 font-bold transition-colors duration-200">Upgrade</router-link>
                    <router-link to="/contact"
                        class="hover:text-indigo-600 font-bold transition-colors duration-200">Contact</router-link>
                </div>

                <div class="flex items-center gap-4">

                    <!-- Language -->
                    <div class="relative group">

                        <button
                            class="flex flex-col items-center justify-center text-slate-500 hover:text-indigo-600 transition-all">

                            <span
                                class="w-9 h-9 flex items-center justify-center rounded-full border border-slate-300 bg-white shadow-sm shadow-slate-200 hover:shadow-indigo-200 transition-all duration-200">

                                <i class="fa-solid fa-globe text-slate-700"></i>

                            </span>

                        </button>
                        <!-- Dropdown -->
                        <div
                            class="absolute right-0 mt-2 w-40 bg-white rounded-xl border border-slate-200 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">

                            <button
                                class="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 hover:rounded-2xl transition text-left">

                                <span class="fi fi-us rounded-sm"></span>

                                <span>English</span>

                            </button>

                            <button
                                class="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 hover:rounded-2xl transition text-left">

                                <span class="fi fi-kh rounded-sm"></span>

                                <span>ខ្មែរ</span>

                            </button>

                            <button
                                class="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 hover:rounded-2xl transition text-left">

                                <span class="fi fi-cn rounded-sm"></span>

                                <span>中文</span>

                            </button>

                        </div>

                    </div>

                    <!-- Sign In -->
                    <router-link to="/login"
                        class="flex flex-col items-center justify-center text-slate-500 hover:text-indigo-600 transition-all">

                        <span
                            class="w-9 h-9 flex items-center justify-center rounded-full border border-slate-300 bg-white shadow-sm shadow-slate-200 hover:shadow-indigo-200 transition-all duration-200">

                            <i class="fa-regular fa-user text-slate-700"></i>

                        </span>

                    </router-link>

                </div>

            </div>
        </div>
    </nav>
</template>