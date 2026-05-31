<template>
    <section class="min-h-8/10x bg-slate-50 flex items-center justify-center px-6 py-12">

        <div class="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden">

            <div class="grid lg:grid-cols-2">

                <!-- Left Side -->
                <div class="relative hidden lg:block">

                    <img src="https://wallpapers.com/images/hd/youtube-banner-gaming-a31n9039v7ohid82.jpg"
                        class="absolute inset-0 w-full h-full object-cover">

                    <!-- Overlay -->
                    <div class="absolute inset-0 bg-gradient-to-br from-black/80 via-indigo-900/70 to-black/80">
                    </div>

                    <div class="relative h-full flex flex-col justify-center p-12 text-white">

                        <!-- Badge -->
                        <span
                            class="inline-flex items-center gap-2 w-fit px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium mb-6">

                            <i class="fa-solid fa-gamepad text-orange-400"></i>

                            Trusted Gaming Platform

                        </span>

                        <!-- Title -->
                        <h2
                            class="text-5xl font-black leading-tight mb-5 bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 bg-clip-text text-transparent">

                            Welcome Back

                        </h2>

                        <!-- Description -->
                        <p class="text-slate-200 text-lg leading-relaxed max-w-md">

                            Login to your account and enjoy fast, secure,
                            and reliable game top-up services anytime.

                        </p>

                        <!-- Features -->
                        <div class="mt-10 space-y-4">

                            <div
                                class="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl px-5 py-4 border border-white/10">

                                <div class="w-11 h-11 rounded-xl bg-emerald-500/20 flex items-center justify-center">

                                    <i class="fa-solid fa-shield-halved text-emerald-400"></i>

                                </div>

                                <span class="font-medium">
                                    Secure Login Protection
                                </span>

                            </div>

                            <div
                                class="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl px-5 py-4 border border-white/10">

                                <div class="w-11 h-11 rounded-xl bg-yellow-500/20 flex items-center justify-center">

                                    <i class="fa-solid fa-bolt text-yellow-400"></i>

                                </div>

                                <span class="font-medium">
                                    Instant Top-Up Delivery
                                </span>

                            </div>

                            <div
                                class="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl px-5 py-4 border border-white/10">

                                <div class="w-11 h-11 rounded-xl bg-sky-500/20 flex items-center justify-center">

                                    <i class="fa-solid fa-headset text-sky-400"></i>

                                </div>

                                <span class="font-medium">
                                    24/7 Customer Support
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

                <!-- Right Side -->
                <div class="p-8 lg:p-12">

                    <div class="text-center mb-8">

                        <div class="w-20 h-20 mx-auto rounded-full bg-indigo-100 flex items-center justify-center mb-4">

                            <i class="fa-solid fa-user text-3xl text-indigo-600"></i>

                        </div>

                        <h1 class="text-3xl font-bold text-slate-800">
                            Sign In
                        </h1>

                        <p class="text-slate-500 mt-2">
                            Access your account
                        </p>

                    </div>

                    <form class="space-y-5">

                        <!-- Email -->
                        <div>

                            <label class="block text-md font-medium text-slate-700 mb-2">
                                Email Address
                            </label>

                            <div class="relative">

                                <i
                                    class="fa-regular fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>

                                <input type="email" placeholder="Enter your email"
                                    class="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500">

                            </div>

                        </div>

                        <!-- Password -->
                        <div>

                            <label class="block text-md font-medium text-slate-700 mb-2">
                                Password
                            </label>

                            <div class="relative">

                                <i class="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>

                                <input type="password" placeholder="Enter your password"
                                    class="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500">

                            </div>

                        </div>

                        <!-- Remember -->
                        <div class="flex items-center justify-between">

                            <label
                                class="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-0 transition cursor-pointer">

                                <input type="checkbox"
                                    class="size-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500">

                                <span class="text-md font-medium text-slate-700">
                                    Remember me
                                </span>

                            </label>

                            <a href="#" class="text-md text-indigo-600 hover:text-indigo-700">
                                Forgot Password?
                            </a>

                        </div>

                        <!-- Login Button -->
                        <button
                            class="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition">

                            Login

                        </button>

                        <!-- Divider -->
                        <div class="relative py-2">

                            <div class="absolute inset-0 flex items-center">
                                <div class="w-full border-t border-slate-200"></div>
                            </div>

                            <div class="relative flex justify-center">
                                <span class="bg-white px-4 text-sm text-slate-400">
                                    OR
                                </span>
                            </div>

                        </div>

                        <!-- Google Login -->
                        <button
                            class="w-full py-3 rounded-xl border border-slate-200 hover:bg-slate-50 transition flex items-center justify-center gap-3 font-medium text-slate-700">

                            <svg class="w-5 h-5" viewBox="0 0 48 48">
                                <path fill="#FFC107"
                                    d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
                                <path fill="#FF3D00"
                                    d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
                                <path fill="#4CAF50"
                                    d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
                                <path fill="#1976D2"
                                    d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
                            </svg>

                            <span>Continue with Google</span>

                        </button>

                    </form>

                    <p class="text-center text-slate-500 mt-8">

                        Don't have an account?

                        <router-link to="/register" class="text-indigo-600 font-semibold hover:text-indigo-700">
                            Register
                        </router-link>

                    </p>

                </div>

            </div>

        </div>

    </section>
</template>