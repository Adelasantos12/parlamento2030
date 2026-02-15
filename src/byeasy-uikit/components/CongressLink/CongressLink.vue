<template>
  <a
    :href="url"
    class="c-congress-link u-color-primary"
    target="_blank"
    title="Ver en el Parlamento"
    ><byeasy-icon class="u-filling-primary" icon="open-blank"></byeasy-icon>Ver en el Parlamento</a
  >
</template>

<script setup>
import { toRefs } from 'vue';
import ByEasyIcon from '../Icon/Icon.vue';

const props = defineProps({
  url: { type: String },
});
const { url } = toRefs(props);
</script>
