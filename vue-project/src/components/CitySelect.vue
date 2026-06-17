<template>
  <div class="city-select-wrapper">
    <select
      class="city-select"
      :value="modelValue"
      @change="handleChange"
    >
      <option value="">{{ placeholder }}</option>
      <option
        v-for="city in cities"
        :key="city.id"
        :value="city.id"
      >
        {{ city.name }}
      </option>
    </select>
  </div>
</template>

<script>
export default {
  name: 'CitySelect',
  props: {
    modelValue: {
      type: [String, Number],
      default: ''
    },
    cities: {
      type: Array,
      required: true
    },
    placeholder: {
      type: String,
      default: 'Выберите город'
    }
  },
  emits: ['update:modelValue', 'change'],
  methods: {
    handleChange(event) {
      const value = event.target.value;
      this.$emit('update:modelValue', value);
      this.$emit('change', value);
    }
  }
}
</script>

<style scoped>
.city-select-wrapper {
    position: relative;
    display: inline-block;
    width: 300px; 
}

.city-select {
    width: 100%;
    height: 50px;
    border: 1px solid rgba(163, 163, 163, 0.5);
    padding-left: 15px;
    padding-right: 30px;
    background-color: white;
    color: #999999;
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    cursor: pointer;
    font-size: 16px;
}

.city-select:focus,
.city-select:active {
    outline: 2px solid #919292;
}

.city-select-wrapper::after {
    content: '⏷';
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 18px;
    color: #cac6c6;
    pointer-events: none;
    transition: transform 0.2s;
}
</style>