<template>
    <nav-bar
        class="col-12"
        :props-current-tab="currentTab"
        :props-tabs="tabs"
        @change-tab="onChangeTab"
        @logout="signOut">
    </nav-bar>

  <div class="container" >
    <hr class="hr hr-blurry" />

    <div class="row d-flex justify-content-center">
      <main class="col-12 col-md-10 col-lg-8 col-xxl-6">

        <div v-if="user">
          <div v-if="currentTab===tabs[0]" >
            <home-view></home-view>
          </div>

          <div v-if="currentTab===tabs[1]">
            <goals-list></goals-list>
          </div>

          <div v-if="currentTab===tabs[2]">
            <stay-alive-view></stay-alive-view>
          </div>
        </div>

        <div v-else>
          <signed-out :errorProp="this.errorObj" @signin="signIn"></signed-out>
        </div>

      </main>

    </div>


    <footer>
      <hr class="hr hr-blurry" />
      <p> Diese Webseite wird rein privat genutzt.  </p>
    </footer>

  </div>

</template>

<script>
import GoalsList from "@/components/goals/GoalsList";
import HomeView from "@/components/HomeView";
import NavBar from "@/components/NavBar";
import axios from "axios";
import SignedOut from "@/components/signedOut";
import StayAliveView from "@/components/stayAlive/stayAliveView.vue";
import {inject} from "vue";


export default {
  name: 'App',
  components: {
    StayAliveView,
    SignedOut,
    NavBar,
    GoalsList,
    HomeView,
  },

  setup(){
    const hostname = inject('hostname');
    return {
      hostname
    }
  },

  data(){
    return{
      user: {},
      currentTab: 'Home',
      tabs: ['Home', 'Goals', 'OnTime'],
      logoURL: require('@/assets/logo.png'),
      errorObj: {
        exists: false,
        message: ''
      }
    }
  },
  methods:{
    onChangeTab(payload){
      console.log(payload);
      this.currentTab=payload;
    },

    async signOut(){
      console.log("Logout");

      try{
        var response = await axios.get(

            this.hostname + "users/" + this.user._id + "/signout",
            {
              withCredentials: true,
              headers: {'Content-type': 'application/json'}
            }
        );
        console.log(response.status);

      }catch (error){
        this.user = undefined;
        console.log("logged out ");
        console.log(error);
      }

      // set user to empty object
      this.user = undefined;
    },

    async signIn(user){

      this.errorObj = await axios.post(
          this.hostname + "signin",
          user,
          {
            withCredentials: true,
            headers: {'Content-type': 'application/json'}
          }

      ).then( function (response){
        console.log("logged in: " + response.data.username);

        var errorObj = {};
        errorObj.exists = false;
        errorObj.message = "";
        return errorObj;

      }).catch(function(error){
        var errorObj = {};
        errorObj.exists = true;

        if(error.response) {
          console.log(error.response.status);
          console.log(error.response.data);

          switch (error.response.status) {
            case 401:
              errorObj.message = "Wrong username or password";
              break;

            case 500:
              errorObj.message = "Internal Error: maybe data bank down?";
              break;

            default:
              errorObj.message = error.response.statusText;

          }
        }else if(error.request){
          console.log(error.request);
          errorObj.message = "No server response";
        }else{
          console.log(error.message);
          errorObj.message = "Unknown Error";
        }
        return errorObj;
      });

      await this.checkCurrentUser();

    },
    async checkCurrentUser(){
      try{
        var response = await axios.get(
            this.hostname + "currentUser",
            {
              withCredentials: true,
              headers: {'Content-type': 'application/json'}
            }
        );
        this.user = response.data;
        console.log("current user is: " + this.user.username);
      }catch (error){
        this.user = undefined;
        console.log("logged out ");
        console.log(error);
      }
    }
  },
  mounted: function () {
    this.checkCurrentUser();
  }
}
</script>

<style>

#app{
  /*font-size: 14px;*/
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  margin-top: 60px;
}
</style>
