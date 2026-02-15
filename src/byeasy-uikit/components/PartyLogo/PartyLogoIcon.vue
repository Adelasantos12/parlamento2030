<template>
  <div class="c-party_logo_icon" :style="getBackground">
    <figure class="c-party_logo_icon__image" :alt="'Logo de ' + getName">
      <icon icon="group" />
    </figure>
  </div>
</template>

<script setup>
import { toRefs, computed } from 'vue';
import Icon from '../Icon/Icon.vue';

const props = defineProps({
  party: { type: String },
});

const { party } = toRefs(props);

const parties = {};

const getBackground = computed(() => {
  return 'background-color: #B3B3B3';
});

const getName = computed(() => {
  return party.value || '';
});
</script>

<style scoped lang="scss">
.c-party_logo_icon {
  display: block;
  border-radius: 50%;
  object-fit: cover;
  width: 5rem;
  height: 5rem;
  position: absolute;
  left: -1.25rem;
  bottom: -1.25rem;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.c-party_logo_icon__image {
  position: relative;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 3rem;
    height: 3rem;
  }
}
</style>
