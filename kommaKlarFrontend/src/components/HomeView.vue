<template>
  <h3 class="display-5"> Home </h3>

  <quotes-list></quotes-list>
</template>

<script>
import QuotesList from "@/components/quotes/QuotesList";
export default {
  name: "HomeView",
  components: {QuotesList}
}
</script>

<style scoped>

</style>