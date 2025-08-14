<template>

  <h5> Sign in </h5>

  <form class="container" novalidate autocomplete="off">

    <div class="col">
      <input
          type="text"
          placeholder="Benutzername"
          v-model="user.username"
          v-on:keyup.enter="$emit('signin', this.user)"
          class="form-control"
          :class="{'is-invalid': errorProp.exists}">
    </div>

    <div class="col">
      <input
          type="password"
          placeholder="Passwort"
          v-model="user.password"
          v-on:keyup.enter="$emit('signin', this.user)"
          class="form-control"
          :class="{'is-invalid': errorProp.exists}">
      <div class="invalid-feedback"> {{errorProp.message}} </div>
    </div>


    <hr class="hr hr-blurry" />

    <div class="col">
      <button type="button" @click="$emit('signin', this.user)" class="btn btn-success form-control">Login</button>
    </div>
  </form>

</template>

<script>

export default {
  name: "signedOut",
  props:{
    errorProp: Object,
  },

  data: function () {
    return{
      user: {
        username: '',
        password: ''
      }
    }
  },
}
</script>

<style scoped>

</style>