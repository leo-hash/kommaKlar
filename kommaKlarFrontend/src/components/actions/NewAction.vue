<template>

  <div class="container">
    <div class="card mb-3 text-bg-secondary">
      <div class="card-header">
        <div v-if="actionProp"> Aktion anpassen</div>
        <div v-else> neue Aktion hinzufügen</div>
      </div>

      <form autocomplete="off" class="container card-body" novalidate>

        <div class="form-group">
          <input
              id="name"
              :class="{'is-invalid': invalidInput}"
              v-model="this.action.name"
              class="form-control"
              placeholder="name"
              type="text">
          <div class="invalid-feedback"> Please choose a name.</div>
        </div>

        <div class="form-group">
          <input
              id="description"
              v-model="this.action.description"
              class="form-control"
              placeholder="description"
              type="text">
        </div>

        <div class="form-group">
          <DatePicker v-model="this.action.date"></DatePicker>
        </div>

        <div class="form-check">
          <input v-if="this.action.done"
                 id="taskDone"
                 checked
                 class="form-check-input"
                 type="checkbox">

          <input v-else
                 id="taskDone"
                 class="form-check-input"
                 type="checkbox">

          <label class="form-check-label float-start" for="taskDone"> <small> Action is done</small> </label>
        </div>


        <hr class="hr hr-blurry"/>

        <div id="button-div" class="d-flex justify-content-between">
          <button class="btn btn-danger" type="button" @click="$emit('abort')">
            <i class="bi bi-x-circle-fill"></i>
          </button>

          <button class="btn btn-success" type="button" @click="onSubmit()">
            <i class="bi bi-check-circle-fill"></i>
          </button>
        </div>

      </form>
    </div>
  </div>
</template>


<script>

import DatePicker from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css';

export default {
  name: "NewAction",
  props: {
    actionProp: Object,
    goalProp: Object
  },
  components: {DatePicker},
  data: function () {
    return {
      invalidInput: false,
      action: {
        name: "",
        description: "",
        done: false,
        date: null
      }
    }
  },
  methods: {
    onSubmit: function () {
      if (this.action.name === "") {
        console.warn("empty Name")
        this.invalidInput = true;
        return null;
      }
      this.invalidInput = false;

      this.$emit('addAction', this.action);
      return this.action;
    }
  },
  created() {
    if (this.actionProp){
      // spread -> clone
      this.action = {...this.actionProp};
    }
  }
}
</script>

<style scoped>
button {
  margin: 0 20%;
}

.form-group {
  padding: 5px;
}

</style>