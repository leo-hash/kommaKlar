<template>
  <div class="container">
      <div v-for="quote in listOfQuotes" :key="quote.id">
        <quotes-view :quoteProp="quote" v-on:delete-quote="onDeleteQuote"></quotes-view>
      </div>

      <div v-if="showAddQuote">
        <new-quote id="addQuote" @add-quote="onAddQuote" @abort="showAddQuote=false"></new-quote>
      </div>

      <button
          id="addQuoteButton"
          type="button"
          class="btn btn-primary"
          v-if="!showAddQuote"
          @click="showAddQuote=!showAddQuote">
        Zitat hinzufügen
      </button>

  </div>
</template>

<script>
import axios from "axios";
import NewQuote from "@/components/quotes/NewQuote";
import QuotesView from "@/components/quotes/QuotesView";
import {inject} from "vue";



export default {
  name: 'QuotesList',
  components: {NewQuote, QuotesView},

  setup(){
    const hostname = inject('hostname');
    return {
      hostname
    }
  },

  data() {
    return {
      listOfQuotes: [],
      showAddQuote: false
    }
  },

  methods:{
    async onAddQuote(payload){
      console.log(payload);
      this.showAddQuote = !this.showAddQuote;

      var response = await axios.post(this.hostname + "quotes", payload, {
        headers: {'Content-type': 'application/json', },
        withCredentials: true
      });

      console.log(response.data);
      await this.getQuotesList();
    },

    async getQuotesList() {
      var response = await axios.get(this.hostname + "quotes", {
        headers: {'Content-type': 'application/json', },
        withCredentials: true
      });
      this.listOfQuotes = response.data;
    },

    async onDeleteQuote(){
      await this.getQuotesList();
    },
  },

  mounted:function (){
    this.getQuotesList();
  }
}
</script>
<style scoped>
h3 {
  margin: 40px 0 0;
}
a {
  color: #42b983;
}
#addQuoteButton{
  padding: 1ex 2ex;
}
</style>
