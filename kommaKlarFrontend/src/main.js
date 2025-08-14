import {createApp} from 'vue'
import App from './App.vue'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle"
import 'bootstrap-icons/font/bootstrap-icons.css';
import './colors.scss';


const app = createApp(App);

// TODO: better handling of different hostnames e.g. localhost, backend ...
// should be handled by env variable, which is set in dockerfiles and skaffold

console.log("API URL:", process.env.VUE_APP_API_URL)
const apiUrl = process.env.VUE_APP_API_URL;

// set global variable for api host name
if( process.env.NODE_ENV === 'production'){
    app.provide('hostname', apiUrl);
    console.log('Production Mode: ' + apiUrl);

    // app.provide('hostname', "https://www.bildet-kommandos.de/api/");
    // // app.provide('hostname', "https://www.bildet-kommandos.de/api/");
    // console.log('Production Mode: ' + 'https://www.bildet-kommandos.de/api/');
} else {
    app.provide('hostname', apiUrl);
    console.log('Development Mode: ' + apiUrl);
}

app.mount('#app');



