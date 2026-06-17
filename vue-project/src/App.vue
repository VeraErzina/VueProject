<template>
  <header>
    <img
      :src="logoImg"
    >
    <img
      :src="nameImg"
    >
  </header>
  <main>
    <div class="title">
      <h1><b>Экскурсии по всему миру</b></h1>
      <div class="input-select">
        <div class="input-wrapper">
        <input
          class="title-input"
          type="text"
          v-model="searchQuery"
          placeholder="Введите название экскурсии"
          @keyup.enter="performSearch" 
        >
        <button
          v-if="searchQuery.length > 0"
          class="clear-btn"
          @click="resetSearch"
          type="button"
          aria-label="Очистить"
        >
        ✕
        </button>
        </div>
          <select id="city" v-model="selectedCityID" class="title-select">
            <option value="">Выбрать город</option>
            <option
              v-for="city in cities"
              :key="city.id"
              :value="city.id"
              @click="performSearch"
            >
              {{ city.name }}
            </option>
          </select>
      </div>
    </div>

    <div v-if="results.length === 0 && ifSearchPerformed" class="no-results">
      <p>Поиск не дал результатов</p>
      <button @click="resetSearch">Сбросить фильтры</button>
    </div>
    <div v-else class="results-grid">
      <ExcursionsCards
        v-for="excursion in results"
        :key="excursion.id"
        :excursion="excursion"
      />
    </div>
  </main>
</template>

<script>
import logoImg from "@/assets/Group.png"
import nameImg from "@/assets/Vector(2).png"
import ExcursionsCards from "./components/ExcursionsCards.vue";

export default {
  name: 'App',
  data(){
    return{
      logoImg,
      nameImg,
      selectedCityID: '',
      cities: [],
      excursions: [],
      results: [],
      searchQuery: '',
      ifSearchPerformed: false
    }
  },
  mounted(){
    console.log('Компонент смонтирован, вызываю fetchCities()')
    this.fetchCitys()
    this.fetchExcursions()
  },
  components: {
    ExcursionsCards
  },
  methods: {
    async fetchCitys(){
      console.log('fetchCities() вызван!')
      this.error = null  
      try{
        const response = await fetch('/cities.json')
        if (!response.ok) throw new Error('Ошибка загрузки')
        this.cities = await response.json()
      }
      catch(err) {
        this.error = err.message
      }
    },

    async fetchExcursions(){
      console.log('fetchExcursions() вызван!')
      this.error = null  
      try{
        const response = await fetch('/excursions.json')
        if (!response.ok) throw new Error('Ошибка загрузки')
        this.excursions = await response.json()
      }
      catch(err) {
        this.error = err.message
      }
    },

    performSearch(){
      this.ifSearchPerformed = true
      const selectedCity = this.selectedCityID
      const query = this.searchQuery.trim().toLowerCase()
      console.log("Поиск вызван")
      if (query === '' && !selectedCity){
        this.result = []
        this.ifSearchPerformed = false
        return
      }
      let filtered = this.excursions
      if (query) {
        filtered = filtered.filter(excursion => excursion.title.toLowerCase().includes(query))
      console.log(this.results)
      }
      if (selectedCity) {
        filtered = filtered.filter(excursion => excursion.city_id === selectedCity)
      }
      this.results = filtered;
      console.log(this.results);
    },

    resetSearch() {
      this.searchQuery = ''
      this.results = []
      this.selectedCityID = ''
      this.ifSearchPerformed = false
    }
  }

}

</script>

<style>
*{
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}

header{
  width: 100%;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 40px;

  img{
    margin-left: 6px;
  }
}

main{
  width: 80%;
  background-color: aqua;
  margin-left: 200px;
  margin-right: 200px;
  margin-top: 30px;
  position: relative;
}

h1{
  font-size: 48px;
}

.title{
  width: 630px;
  height: 200px;
  position: absolute;
  left: 50%;
  transform: translate(-50%);
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
}

.input-wrapper {
  position: relative;
  display: inline-block;  
  width: 300px;          
}

.title-input{
  width: 300px;
  height: 50px;
  border: 1px solid rgba(163, 163, 163, 0.5);
  margin-right: 15px;
  padding-left: 10px;
  padding-right: 30px;
  color: #999999;
  background-color: white;
}

.title-input:focus, .title-input:active, .title-select:focus, .title-select:active {
  outline: 2px solid #919292;
}

.input-select{
  position: relative;
}

.input-select::after {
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

.clear-btn {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  padding: 0;
  margin: 0;
  font-size: 18px;
  color: #999;
  cursor: pointer;
  line-height: 1;
  transition: color 0.2s;
}
.clear-btn:hover {
  color: #333;
}
.clear-btn:focus-visible {
  outline: 2px solid #919292; 
  outline-offset: 2px;
}

.title-select{
  width: 300px;
  height: 50px;
  border: 1px solid rgba(163, 163, 163, 0.5);
  margin-left: 15px;
  padding-left: 15px;
  background-color: white;
  color: #999999;
  appearance: none;
  -webkit-appearance: none; /* для Safari и старых Chrome */
  -moz-appearance: none;
  padding-right: 30px;
}

.no-results{
  width: 400px;
  height: 150px;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  justify-content: space-around;
  align-items: center;
  flex-direction: column;

  p{
    font-size: 24px;
  }

  button{
    width: 200px;
    height: 40px;
    background-color: #00A7FF;
    border: none;
    border-radius: 3px;
    color: white;
    cursor: pointer;
  }
}

.results-grid{
  position: absolute;
  display: grid;
  grid-template-columns: repeat(3, 1fr); 
  gap: auto; 
  justify-items: center;
  margin-top: 300px;
  width: 100%;
  left: 50%;
  transform: translate(-50%);
}
</style>


