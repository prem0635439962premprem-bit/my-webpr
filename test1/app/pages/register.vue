<template>
    <div>
        <input type="text" v-model="user_id" id="user_id">
    </div>

    <div>
        <input type="text" v-model="username" id="username">
    </div>

    <div>
        <input type="text" v-model="password" id="password">
    </div>

    <div>
        <input type="text" v-model="email" id="email">
    </div>
    <div>
        <input type="text" v-model="address" placeholder="Enter address" />
    </div>

    <div>
        <button class="border rounded-md px-2.5 py-2" @click="register(user_id, username, password, email, address)">
            Register
        </button>
        <nuxt-link to="/">
            <button>
                login
            </button>
        </nuxt-link>
    </div>
</template>

<script setup>
import { service } from '../composble/service';

const { register } = service();

const user_id = ref('');
const username = ref('');
const password = ref('');
const email = ref('');
const address = ref('');
</script>