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

export default {
  name: 'App',
  data(){
    return{
      logoImg,
      nameImg,
      selectedCityID: '',
      cities: []
    }
  },
  mounted(){
    console.log('Компонент смонтирован, вызываю fetchCities()')
    this.fetchCitys()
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


