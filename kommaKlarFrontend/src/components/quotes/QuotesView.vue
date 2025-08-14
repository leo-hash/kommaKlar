<template>

  <div class="container" >

      <div v-if="!changeQuote" class="card mb-4 text-bg-primary">
        <!--   show this quote   -->
        <div class="card-header text-bg-dark">

          <!--  dropdown menu      -->
          <div class="dropdown float-end">
            <i class="bi bi-three-dots-vertical"
               type="button"
               id="dropdownMenuButton"
               data-bs-toggle="dropdown">
            </i>
            <div class="dropdown-menu" aria-labelledby="dropdownMenuButton">
              <div class="dropdown-item" @click="changeQuote=true">change</div>
              <div class="dropdown-item" @click="onDeleteQuote">delete</div>
            </div>
          </div>
        </div>

        <div class="card-body">
          <blockquote class="blockquote mb-0">
            <p class="quote "> <small>{{ this.quote.quote }} </small></p>
            <footer class="blockquote-footer text-bg-primary author"> {{ this.quote.author }} </footer>
          </blockquote>
        </div>

      </div>


    <!--   change this goal -->
    <div v-if="changeQuote">
      <new-quote :quoteProp="this.quote" @add-quote="onChangeQuote" @abort="changeQuote=false"></new-quote>
    </div>


  </div>


</template>
<script>

import axios from "axios";
import NewQuote from "@/components/quotes/NewQuote";
import {inject} from "vue";



export default {
  name: "QuotesView",

  components: {
    NewQuote

  },

  props: {
    quoteProp: Object
  },

  emits:{
    deleteQuote(){
      return true;
    }
  },

  watch:{
    quoteProp(){
      this.quote = {...this.quoteProp};
    }
  },

  setup(){
    const hostname = inject('hostname');
    return {
      hostname
    }
  },

  data() {
    return{
      quote: {...this.quoteProp},
      changeQuote: false,
    }
  },

  methods: {
    async onDeleteQuote(){
      var response = await axios.delete(this.hostname + "quotes/" + this.quote._id,{
        headers: {'Content-type': 'application/json'},
        withCredentials: true
      });
      console.log(response.data);
      this.$emit('deleteQuote');
    },

    async onChangeQuote(payload){
      console.log(payload);
      this.changeQuote = false;

      var response = await axios.put(this.hostname + "quotes/" + this.quote._id, payload,{
        headers: {'Content-type': 'application/json'},
        withCredentials: true
      });
      console.log(response);
      await this.getQuote();
    },

    async getQuote() {
      var response = await axios.get(this.hostname + "quotes/" + this.quote._id, {
        headers: {'Content-type': 'application/json'},
        withCredentials: true
      });
      this.quote = response.data;
    }
  },
  mounted:function (){
    this.getQuote();
  },


}
</script>
<style scoped>

.quote{
  text-align: left;
  font-size: 16px;
}

.author{
  text-align: left;
  font-size: 16px;
}
</style>