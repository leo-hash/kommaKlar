<template>
  <div class="container">
    <div class="card mb-4 text-bg-primary">
      <div class="card-header">
        <div v-if="goalProp"> Ziel anpassen </div>
        <div v-else> neues Ziel hizufügen </div>
      </div>

      <form class="container card-body" novalidate autocomplete="off">

        <div class="form-group">
  <!--            <label class="form-label float-start">Name</label>-->
              <input
                  type="text"
                  class="form-control"
                  :class="{'is-invalid': invalidInput}"
                  placeholder="name"
                  id="name"
                  v-model="this.goal.name">
              <div class="invalid-feedback"> Please choose a name. </div>
        </div>

        <div class="form-group">
  <!--        <label class="form-label float-start">Description</label>-->
          <input
                type="text"
                class="form-control"
                id="description"
                placeholder="description"
                v-model="this.goal.description">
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
  name: "NewGoal",
  props:{
    goalProp: Object
  },
  data: function () {
    return{
      invalidInput: false,
      goal: {
        name: "",
        description: ""
      }
    }
  },
  methods: {
    onSubmit: function (){
      if( this.goal.name==="" ){
        console.warn("empty Name")
        this.invalidInput = true;
        return null;
      }
      this.invalidInput = false;

      this.$emit('addGoal', this.goal);
      return this.goal;
    }
  },
  created() {
    if (this.goalProp){
      // spread -> clone
      this.goal = {...this.goalProp};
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