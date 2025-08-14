<template>

  <div class="container" >

    <!--  card for showing this goal   -->
    <div v-if="!changeGoal" class="card mb-4 text-bg-primary">

      <div class="card-header text-bg-dark">
        <h6 class="card-title float-start text-break"> {{ this.goal.name }} </h6>

        <!--  dropdown menu      -->
        <div class="dropdown float-end">
          <i class="bi bi-three-dots-vertical"
             type="button"
             id="dropdownMenuButton"
             data-bs-toggle="dropdown">
          </i>
          <div class="dropdown-menu" aria-labelledby="dropdownMenuButton">
            <div class="dropdown-item" @click="changeGoal=true">change</div>
            <div class="dropdown-item" @click="onDeleteGoal">delete</div>
          </div>
        </div>
      </div>


      <div class="card-body">

        <!--   description     -->
        <div class="card-subtitle mb-2 float-start text-break description">
          {{ this.goal.description }}
        </div>

        <!--   show actions for this goal   -->
        <!--   TODO: try to use color-contrast for btn like 3 dots     -->
        <div class="row d-block text-bg-primary">
          <button type="button"
                  class="btn"
                  v-if="!showActions"
                  @click="showActions=true">
            <i class="bi bi-chevron-down"></i>
          </button>

          <button type="button"
                  class="btn"
                  v-if="showActions"
                  @click="showActions=false">
            <i class="bi bi-chevron-up"></i>
          </button>
        </div>

        <!--    action list    -->
        <div id="actions" v-if="showActions">
          <hr class="hr hr-blurry" />
          <action-list :goal="this.goal"></action-list>
        </div>

      </div>
    </div>


    <!--   card for changing this goal -->
    <div v-if="changeGoal">
      <new-goal :goalProp="this.goal" @add-goal="onChangeGoal" @abort="changeGoal=false"></new-goal>
    </div>
  </div>

</template>
<script>

import NewGoal from "@/components/goals/NewGoal";
import axios from "axios";
import ActionList from "@/components/actions/actionList";
import {inject} from "vue";


export default {
  name: "GoalView",

  components: {
    ActionList,
    NewGoal
  },

  props: {
    goalProp: Object
  },

  emits:{
    deleteGoal(){
      return true;
    }
  },

  watch:{
    // update goal when goalProp changes -> deleted
    goalProp(){
      this.goal = {...this.goalProp};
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
      goal: {...this.goalProp},
      changeGoal: false,
      showActions: false
    }
  },

  methods: {
    async onDeleteGoal(){
      var response = await axios.delete(this.hostname + "goals/" + this.goal._id,{
        headers: {'Content-type': 'application/json'},
        withCredentials: true
      });
      console.log(response.data);
      this.$emit('deleteGoal');
    },

    async onChangeGoal(payload){
      console.log(payload);
      this.changeGoal = false;

      var response = await axios.put(this.hostname + "goals/" + this.goal._id, payload,{
        headers: {'Content-type': 'application/json'},
        withCredentials: true
      });
      console.log(response);
      await this.getGoal();
    },

    async getGoal() {
      var response = await axios.get(this.hostname + "goals/" + this.goal._id, {
        headers: {'Content-type': 'application/json'},
        withCredentials: true
      });
      this.goal = response.data;
    }
  },
  mounted:function (){
    this.getGoal();
  },
}


</script>
<style scoped>


</style>