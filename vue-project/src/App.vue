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
      nameImg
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
</style>


