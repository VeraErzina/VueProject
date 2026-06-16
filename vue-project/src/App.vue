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
          @input="onInput"
        >
        <div v-if="searchQuery.length > 0" class="results-container">
          <div v-if="results.length === 0" class="no-results">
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
        </div>
      </div>
    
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
      timer: null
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

    onInput() {
      clearTimeout(this.timer)
      this.timer = setTimeout(() => {
        this.performSearch()
      }, 500)
    },

    performSearch(){
      const query = this.searchQuery.trim().toLowerCase()
      console.log("Поиск вызван")
      if (query === ''){
        this.result = []
        return
      }
      this.result = this.excursions.filter(excursion => excursion.title.toLowerCase().includes(query))
      console.log(this.result)
    },

    resetSearch() {
      this.searchQuery = ''
      this.results = []
      clearTimeout(this.timer)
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
</style>


