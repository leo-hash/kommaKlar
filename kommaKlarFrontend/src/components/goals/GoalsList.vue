<template>
  <div class="container">
    <h1 class="display-5"> Ziele </h1>

    <div v-for="goal in listOfGoals" :key="goal.id">
      <goal-view :goalProp="goal" @delete-goal="onDeleteGoal"></goal-view>
    </div>

    <div v-if="showAddGoal">
      <new-goal id="addGoal" @add-goal="onAddGoal" @abort="showAddGoal=false"></new-goal>
    </div>

    <button
        id="addQuoteButton"
        type="button"
        class="btn btn-primary"
        v-if="!showAddGoal"
        @click="showAddGoal=!showAddGoal">
      Ziel hinzufügen
    </button>
  </div>
</template>

<script>
import GoalView from "@/components/goals/GoalView";
import NewGoal from "@/components/goals/NewGoal";
import axios from "axios";
import {inject} from "vue";



export default {
  name: 'GoalsList',
  components: {NewGoal, GoalView},

  setup(){
    const hostname = inject('hostname');
    return {
      hostname
    }
  },

  data() {
    return {
      listOfGoals: [],
      showAddGoal: false
    }
  },

  methods:{
    async onAddGoal(payload){
      console.log(payload);
      this.showAddGoal = !this.showAddGoal;

      var response = await axios.post(this.hostname + "goals", payload, {
        headers: {'Content-type': 'application/json', },
        withCredentials: true
      });

      console.log(response.data);
      await this.getGoalsList();
    },

    async getGoalsList() {
      var response = await axios.get(this.hostname + "goals", {
        headers: {'Content-type': 'application/json', },
        withCredentials: true
      });
      this.listOfGoals = response.data;
    },

    async onDeleteGoal(){
      await this.getGoalsList();
    },
  },

  mounted:function (){
    this.getGoalsList();
  }
}
</script>
<style scoped>

#addQuoteButton{
  padding: 1ex 2ex;
}

</style>
