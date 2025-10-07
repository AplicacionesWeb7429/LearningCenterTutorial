<script setup lang="js">
import {useI18n} from 'vue-i18n';
const {t} = useI18n();
</script>
<template>
  <div class="grid bg-primary mt-4 align-content-center justify-content-center">
    <div class="col-12  ml-3 align-items-center">
      <p> Copyright 2025 ACME Studios </p>
    </div>
    <div class="col-12  ml-3 align-items-center justify-content-center">
      <p>
        {{t('authoring-phrase.intro')}} <i class="pi pi-heart text-red-500"></i>
        {{t('authoring-phrase.use')}} <a href="primveu.org">Primevue</a>
        {{t('authoring-phrase.author', {brand: 'ACME'})}}

      </p>
    </div>
  </div>
</template>
<style scoped></style>