<template>
  <div class="container">
<!--    <div> To Do </div>-->


    <div class="accordion mb-3" id="accordionActionList">
      <div v-for="action in this.actionList" :key="action.id">
        <action-view
            :action-prop="action"
            :goal="goal"
            @delete-action="onDeleteAction">
        </action-view>
      </div>
    </div>



    <div v-if="showAddAction">
      <new-action
          :goalProp="goal"
          @add-action="onAddAction"
          @abort="showAddAction=false">
      </new-action>
    </div>

    <button
        id="addActionButton"
        type="button"
        class="btn btn-secondary"
        v-if="!showAddAction"
        @click="showAddAction=!showAddAction">
      Aktion hinzufügen
    </button>

  </div>
</template>

<script>
import ActionView from "@/components/actions/actionView";
import axios from "axios";
import NewAction from "@/components/actions/NewAction";
import {inject} from "vue";


export default {
  name: "actionList",
  components: {NewAction, ActionView},

  props: {
    goal: [Object]
  },

  setup(){
    const hostname = inject('hostname');
    return {
      hostname
    }
  },

  data() {
    return {
      actionList: [],
      showAddAction: false
    }
  },
  methods:{
    async getActionList() {
      var response = await axios.get(
          this.hostname + "goals/" + this.goal._id + "/actions", {
            headers: {'Content-type': 'application/json'},
            withCredentials: true
      });
      this.actionList = response.data;
      console.log(this.actionList);
    },

    async onAddAction(payload){
      console.log(payload);
      this.showAddAction = false;

      var response = await axios.post(
          this.hostname + "goals/" + this.goal._id + "/actions",
          payload, {
            headers: {'Content-type': 'application/json'},
            withCredentials: true
          });

      console.log(response.data);
      await this.getActionList();
    },

    async onDeleteAction(){
      await this.getActionList();
    },
  },

  mounted:function (){
    this.getActionList();
  }

}
</script>

<style scoped>

#addActionButton{
  padding: 1ex 2ex;
}

</style>