<template>
    <div>
        <input type="text" v-model="username"  id="username">
    </div>

    <div>
        <input type="text" v-model="password"  id="password">
    </div>

    <div>
        <button class="border rounded-md px-2.5 py-2" @click="login(username, password)">
            Login
        </button>
        <nuxt-link to="/register">
            <button>
                register
            </button>
        </nuxt-link>
    </div>
    
</template>

<script setup>
import { service } from '../composble/service';

const { login } = service();

const username = ref('');
const password = ref('');
</script>