<script>
import deviceChart from "@/components/stayAlive/deviceChart.vue";
import axios from "axios";
import {inject} from "vue";

export default{
  name: "stayAliveView",
  components: {deviceChart},

  setup(){
    const hostname = inject('hostname');
    return {
      hostname
    }
  },

  data() {
    return {
      deviceDataList :[],
      deviceList: [],
      dataLoaded: false
    }
  },

  methods:{
    async getDevices(){
      var list =  (await axios.get(this.hostname + "device", {
        headers: {'Content-type': 'application/json',},
        withCredentials: true
      })).data;
      this.deviceList = list;
      return list;
    },

    async loadDataSets(device, index){
      var dataList =  (await axios.get(this.hostname + 'device/' + device._id + '/session', {
        headers: {'Content-type': 'application/json',},
        withCredentials: true
      })).data;

      var cleanList = [];
      dataList.forEach(function (elem) {
        cleanList.push({x: elem.start, y: index});
        cleanList.push({x: elem.end, y: index });
        cleanList.push({x: NaN, y: index});
      })

      // console.log('DataSet fully loaded');
      this.deviceDataList.push(cleanList);
      return cleanList;
    },

    async getData(){
      await this.getDevices();

      var promises = [];
      for( let i = 0; i < this.deviceList.length; i++){
        promises.push(this.loadDataSets(this.deviceList[i], i));
      }
      await Promise.all(promises);
      // console.log('getData finished');
    },

    async generate(){
      await this.getData();
      this.dataLoaded = true;
    },

  },

  mounted: function (){
    this.generate();
  }

}
</script>

<template>

  <div class="container">
    <h1 class="display-5"> On-Time </h1>

    <div v-if="dataLoaded">
      <device-chart
          :prop-device-data-list="deviceDataList"
          :prop-device-list="deviceList">
      </device-chart>
    </div>
  </div>


</template>

<style scoped>

</style>