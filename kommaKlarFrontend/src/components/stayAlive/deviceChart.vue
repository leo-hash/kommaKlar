<script>
import {Chart} from "chart.js/auto";
import 'chartjs-adapter-moment'
import {inject} from "vue";


export default {
  name: "deviceChart",

  props: {
    propDeviceList: Object,
    propDeviceDataList: Object
  },

  setup(){
    const hostname = inject('hostname');
    return {
      hostname
    }
  },

  data() {
    return {
      myChart: Object,
      units:[{
        unit: 'minute',
        text: 'Minuten'
      },{
        unit: 'hour',
        text: 'Stunden'
      },{
        unit: 'day',
        text: 'Tage'
      }],

      currentUnit: Object,
    }
  },

  methods:{

    changeUnit(unit){
      this.currentUnit = unit;
      console.log(unit.unit);

      // console.log(this.myChart.options.scales.x);
      //
      // this.myChart.options.scales.x = {
      //   type: 'time',
      //   time: {
      //     unit: unit.unit
      //   },
      //   grid:{
      //     display: false
      //   },
      // }
      //
      // console.log(this.myChart.options.scales.x);

      this.myChart.update();
    },

    generateFullDataSet(){
      let string = [];
      for(let i = 0; i < this.propDeviceList.length; i++){
        string.push({
          label:  this.propDeviceList[i].name,
          data: this.propDeviceDataList[i]
        });
      }
      return string;
    },

    generateChart(){
      const canvas = document.getElementById('chartCanvas');
      const config = {
        type: 'line',
        data: {
          datasets: this.generateFullDataSet()
        },

        options:{
          borderWidth: 6,

          elements: {
            point:{
              borderWidth: 1
            }
          },

          plugins:{
            legend:{
              position: 'bottom',
              labels:{
                boxWidth: 20,

                font:{
                  family: 'Allerta Stencil',
                  size: 14
                },
              },
            },
          },

          scales: {
            x: {
              type: 'time',
              time: {
                unit: this.currentUnit.unit
              },
              grid:{
                display: false
              },
            },

            y:{
              suggestedMin: -0.5,
              suggestedMax: this.propDeviceList.length - 0.5,

              display: false,

              grid:{
                display: false
              },
            }
          }
        }
      };

      this.myChart = new Chart(canvas, config);
    },
  },


  mounted:function (){
    this.currentUnit = this.units[0];
    this.generateChart();
  }
}
</script>

<template>

  <div class="dropdown">
    <button class="btn btn-secondary dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false">
      {{this.currentUnit.text}}
    </button>
    <ul class="dropdown-menu">
      <li><a class="dropdown-item" @click="this.changeUnit(this.units[0])">Minuten</a></li>
      <li><a class="dropdown-item" @click="this.changeUnit(this.units[1])">Stunden</a></li>
      <li><a class="dropdown-item" @click="this.changeUnit(this.units[2])">Tage</a></li>
    </ul>
  </div>

  <div style="width: 600px;">
    <canvas id="chartCanvas"></canvas>
  </div>
</template>

<style scoped>

</style>