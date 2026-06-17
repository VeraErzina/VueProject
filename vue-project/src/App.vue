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
      <h1><b>Экскурсии по всему миру</b></h1>
      <div>
        <input
          type="text"
          v-model="searchQuery"
          placeholder="Введите название экскурсии"
          @keyup.enter="performSearch" 
        >
    
        <select id="city" v-model="selectedCityID">
          <option value="">Выбрать город</option>
          <option
            v-for="city in cities"
            :key="city.id"
            :value="city.name"
          >
            {{ city.name }}
          </option>
        </select>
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
      const query = this.searchQuery.trim().toLowerCase()
      console.log("Поиск вызван")
      if (query === ''){
        this.result = []
        return
      }
      this.results = this.excursions.filter(excursion => excursion.title.toLowerCase().includes(query))
      console.log(this.results)
    },

    resetSearch() {
      this.searchQuery = ''
      this.results = []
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
  display: flex;
  justify-content: center;
}

h1{
  font-size: 48px;
}

.no-results{
  width: 400px;
  background-color: beige;
  height: 100px;
  position: fixed;
  top: 50%;
}

.result-grid{
  background-color: bisque;
  display: grid;
  grid-template-columns: repeat(3, 1fr); 
  gap: 20px; 
  justify-items: center;
}
</style>


