<template>
  <div class="container">

    <div class="accordion-item  text-bg-secondary" v-if="!changeAction">

      <h2 class="accordion-header">
        <button class="accordion-button text-bg-secondary"
                type="button"
                data-bs-toggle="collapse"
                :data-bs-target="'#collapse' + this.action._id">

          <div class="float-start text-break">
            <i class="bi bi-check-circle-fill  text-success"
               v-if="this.action.done===true"
               @click="onChangeToDone"
            ></i>

            <i class="bi bi-x-circle-fill text-warning"
               v-else
               @click="onChangeToDone"
            ></i>

            {{ this.action.name }}
          </div>
        </button>
      </h2>
      <div v-bind:id="'collapse' + this.action._id"
           class="accordion-collapse collapse"
           data-bs-parent="#accordionActionList">
        <div class="accordion-body text-break">
          <div v-if="this.action.description">
            <div class="description">
              <div class="float-start">
                {{ this.action.description }}
              </div>

              <div class="dropdown float-end">
                <i class="bi bi-three-dots-vertical"
                   type="button"
                   id="dropdownMenuButton"
                   data-bs-toggle="dropdown">
                </i>
                <div class="dropdown-menu" aria-labelledby="dropdownMenuButton">
                  <div class="dropdown-item" @click="onChangeToDone">done</div>
                  <div class="dropdown-item" @click="changeAction=true">change</div>
                  <div class="dropdown-item" @click="onDeleteAction">delete</div>
                </div>
              </div>
            </div>
            <br>
          </div>

          <hr
              v-if="this.action.description && this.action.date"
              class="hr hr-blurry"
          />

          <div v-if="this.action.date">
            <small class="date">
              {{this.action.date.toLocaleDateString()}}
              ,
              {{this.action.date.toLocaleTimeString().split(":")[0]
                .concat(':', this.action.date.toLocaleTimeString().split(":")[1])}}
              Uhr
            </small>
          </div>

        </div>
      </div>

    </div>

    <div v-if="changeAction">
      <new-action
          :goalProp="goal"
          :actionProp="this.action"
          @add-action="onChangeAction"
          @abort="changeAction=false">
      </new-action>
    </div>

  </div>
</template>

<script>
import axios from "axios";
import NewAction from "@/components/actions/NewAction";
import {inject} from "vue";


export default {
  name: "actionView",
  components: {NewAction},

  props:{
    actionProp: Object,
    goal: Object
  },

  watch:{
    // update action when actionProp changes -> deleted
    actionProp(){
      this.action = {...this.actionProp};
      if (this.actionProp.date){
        this.action.date = new Date(this.actionProp.date);
      }
    }
  },

  setup(){
    const hostname = inject('hostname');
    return {
      hostname
    }
  },

  created() {
    if(this.actionProp.date){
      this.action.date = new Date(this.actionProp.date);
    }
  },

  data(){
    return{
      action: {...this.actionProp},
      changeAction: false,
    }
  },

  methods: {
    async onDeleteAction(){
      var response = await axios.delete(
          this.hostname + "goals/" + this.goal._id + "/actions/" + this.action._id, {
            headers: {'Content-type': 'application/json'},
            withCredentials: true
      });
      console.log(response.data);
      this.$emit('deleteAction');
    },

    async onChangeAction(payload) {
      console.log(payload);
      this.changeAction = false;

      var response = await axios.put(
          this.hostname + "goals/" + this.goal._id + "/actions/" + this.action._id,
          payload, {
            headers: {'Content-type': 'application/json'},
            withCredentials: true
          });

      console.log(response);
      this.action = response.data;
      if(this.action.date){
        this.action.date = new Date(response.data.date);
      }
    },

    async onChangeToDone(){
      this.action.done = !this.action.done;
      await this.onChangeAction(this.action);
    }
  },
}
</script>

<style scoped>
.description {
  text-align: left;
}

</style>