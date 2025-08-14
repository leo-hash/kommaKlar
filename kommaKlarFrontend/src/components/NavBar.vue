<template>

  <nav class="navbar navbar-expand-lg fixed-top navbar-dark bg-dark">
    <div class="container-fluid">
      <a class="navbar-brand" href="#">
        <div @click="onTabChange(tabs[0])">
          <img :src="logoURL" height="40" alt="" >
          <div id="navbar-title" class="align-middle"> komma klar </div>
        </div>
      </a>

      <button class="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="navbar-collapse collapse"
           id="navbarNav">

        <ul class="navbar-nav">
          <li class="nav-item "
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav">
  <!--        data-bs-toogle/target sets navbar to collapse after clicking on nav-item-->
            <a
                class="nav-link"
                :class="{'active': currentTab===tabs[0]}"
                @click="onTabChange(tabs[0])">
              Home
            </a>
          </li>

          <li class="nav-item"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav">
            <a
                class="nav-link"
                :class="{'active': currentTab===tabs[1]}"
                @click="onTabChange(tabs[1])">
              Ziele
            </a>
          </li>

          <li class="nav-item"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav">
            <a
                class="nav-link"
                :class="{'active': currentTab===tabs[2]}"
                @click="onTabChange(tabs[2])">
              OnTime
            </a>
          </li>

          <li class="nav-item "
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav">
            <a
                class="nav-link"
                @click="$emit('logout')">
              Logout
            </a>
          </li>

        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: "NavBar",
  props:{
    propsCurrentTab: String,
    propsTabs: Array
  },
  emits:{
    changeTab(payload){
      return payload !== null;
    },
    logout(){
      return true;
    }
  },
  data(){
    return{
      currentTab: this.propsCurrentTab,
      tabs: this.propsTabs,
      logoURL: require('@/assets/logo.png')
    }
  },
  methods: {
    onTabChange(newTab){
      this.currentTab = newTab;
      this.$emit('changeTab', newTab);
    },
  }
}
</script>

<style scoped>
.navbar{
  /*border-radius: 7px;*/
  padding: 5px;
  font-family: Saira Stencil One, sans-serif;
  font-size: larger;
}

#navbar-title {
  font-family: Saira Stencil One, sans-serif;
  font-size: larger;
  display: inline;
}


</style>