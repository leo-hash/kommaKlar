<template>
  <div class="container">
    <div class="card mb-4 text-bg-primary">
      <div class="card-header">
        <div v-if="quoteProp"> Zitat anpassen </div>
        <div v-else> neues Zitat hinzufügen </div>
      </div>

      <form class="container card-body" novalidate autocomplete="off">

        <div class="form-group">
          <input
              type="text"
              class="form-control"
              :class="{'is-invalid': invalidQuote}"
              placeholder="quote"
              id="quote"
              v-model="this.quote.quote">
          <div class="invalid-feedback"> Please choose a quote. </div>
        </div>

        <div class="form-group">
          <input
              type="text"
              class="form-control"
              :class="{'is-invalid': invalidAuthor}"
              placeholder="author"
              id="author"
              v-model="this.quote.author">
          <div class="invalid-feedback"> Please choose a author. </div>
        </div>

        <hr class="hr hr-blurry" />

        <div id="button-div" class="d-flex justify-content-between">
          <button type="button" class="btn btn-danger" @click="$emit('abort')">
            <i class="bi bi-x-circle-fill"></i>
          </button>

          <button type="button" class="btn btn-success" @click="onSubmit()">
            <i class="bi bi-check-circle-fill"></i>
          </button>
        </div>
      </form>

    </div>
  </div>
</template>

<script>

export default {
  name: "NewQuote",
  props:{
    quoteProp: Object
  },
  data: function () {
    return{
      invalidQuote: false,
      invalidAuthor: false,
      quote: {
        quote: "",
        author: "",
      }
    }
  },
  methods: {
    onSubmit: function (){
      if( this.quote.quote==="" ){
        console.warn("empty Quote")
        this.invalidQuote = true;
      }else{
        this.invalidQuote = false;
      }

      if(this.quote.author==="" ){
        console.warn("empty Author")
        this.invalidAuthor = true;
      }else{
        this.invalidAuthor = false;
      }

      if(this.invalidAuthor || this.invalidQuote){
        return null;
      }

      this.$emit('addQuote', this.quote);
      return this.quote;
    },
  },
  created() {
    if (this.quoteProp){
      // spread -> clone
      this.quote = {...this.quoteProp};
    }
  }
}
</script>

<style scoped>
button {
  margin: 0 20%;
}
.form-group{
  padding: 5px;
}

</style>