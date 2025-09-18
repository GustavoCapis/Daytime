function load() {
    let msg = document.getElementById('msg')
    let img = document.getElementById('img')
    let date = new Date() //verify current date
    let hour = date.getHours() //verify current hour
    
    msg.innerHTML = `It's ${hour} o'clock.`

    if (hour >= 0 && hour < 12) {
        //Morning
        img.src = './imgs/morning.jpg'
    } else if (hour >= 12 && hour < 18) {
        //Afternoon
        img.src = './imgs/afternoon.jpg'
        document.body.style.background = '#eb8c4cad'
    } else {
        //Night
        img.src ='./imgs/night.jpg'
        document.body.style.background = '#09092fea'
    }

}