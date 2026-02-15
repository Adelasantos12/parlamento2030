<template>
  <div class="c-party_logo__container">
    <img v-if="logoSrc" class="c-party_logo__image" :src="logoSrc" :alt="'Logo de ' + party" />
  </div>
</template>

<script setup>
import { ref, toRefs, watchEffect } from 'vue';
const props = defineProps({
  party: { type: String },
});
const { party } = toRefs(props);

const logos = {};

let logoSrc = ref('');

watchEffect(async () => {
  if (party.value in logos) {
    // This part is currently empty as logos is empty
    // If logos are added in the future, they can be imported here
  }
});
</script>

<style scoped lang="scss">
.c-party_logo {
  &__container {
    width: rem($spacer-unit * 10);
    height: rem($spacer-unit * 10);
    border-radius: 50%;
    object-fit: cover;
    display: block;
    position: absolute;
    bottom: rem($spacer-unit * 10 * -0.25);
    left: rem($spacer-unit * 10 * -0.25);
    position: absolute;
    text-align: center;
    background-color: white;
    overflow: hidden;
  }

  &__image {
    max-width: 100%;
    vertical-align: middle;
  }
}
</style>
