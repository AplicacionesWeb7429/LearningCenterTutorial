<script setup lang="js">
import {useI18n} from 'vue-i18n'
const {t} = useI18n()
const unavailable ="";

</script>
<template>
  <div class="align-content-start justify-content-start m-4">
    <h1>{{ t('pageNotFound.title') }}</h1>
    <p>{{ t('pageNotFound.content'), {'unavailable-route': unavailableRoute} }}</p>
  </div>
</template>
<style scoped />