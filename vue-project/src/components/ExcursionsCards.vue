<template>
    <div class="excursion-card">
        <div class="card-cover">
            <img 
            :src="excursion.main_photo.original"
            width="345px"
            height="200px"
            />
        </div>
        <div class="card-body">
            <div class="card-name">
                <span class="rating"><span class="yellow-star">&#9733;</span> <span class="review">{{ excursion.customers_review_rating }}</span> <span class="recommendation">({{ excursion.recommendation }})</span></span>
                <h4 class="card-title">{{ excursion.title }}</h4>
            </div>
            <div class="card-price">
                <span><b>от {{ excursion.price }} </b></span>
                <p> за экскурсию</p>
            </div>
        </div>
  </div>
</template>

<script>

export default {
  name: 'ExcursionsCards',
  props: {
    excursion: {
        type: Object,
        required: true
    }
  }
}


</script>

<style scoped>

.excursion-card{
    width: 345px;
    height: 342px;
    overflow: hidden;
}

.card-cover{
    border-radius: 10px;
    overflow: hidden;
}

.yellow-star{
    color: #FFD300;
    font-size: 20px;
}

.recommendation{
    font-size: 12px;
    color:#999999;
}

.review{
    font-size: 14px;
}

.card-price{
    margin-top: 7px;
    span{
        font-size: 22px;
    }
    p{
        font-size: 12px;
        color:#999999;
    }
}
</style>
