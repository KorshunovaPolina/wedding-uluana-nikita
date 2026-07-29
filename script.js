// Таймер свадьбы


const weddingDate = new Date("October 10, 2026 15:00:00").getTime();



function updateTimer() {


    const now = new Date().getTime();


    const distance = weddingDate - now;



    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );



    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) 
        / (1000 * 60 * 60)
    );



    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) 
        / (1000 * 60)
    );



    const seconds = Math.floor(
        (distance % (1000 * 60)) 
        / 1000
    );



    document.getElementById("days").innerHTML = days;

    document.getElementById("hours").innerHTML = hours;

    document.getElementById("minutes").innerHTML = minutes;

    document.getElementById("seconds").innerHTML = seconds;


}



setInterval(updateTimer, 1000);


updateTimer();







// Форма напитков


const form = document.getElementById("drinkForm");



if(form){


form.addEventListener("submit", function(e){


    e.preventDefault();



    let drinks = [];



    document
    .querySelectorAll('input[name="drink"]:checked')
    .forEach(function(item){


        drinks.push(item.value);


    });




    const name = document
    .getElementById("guestName")
    .value;





    fetch("https://script.google.com/macros/s/AKfycbygHtbATLJu1wslX-ROAGTBfTNGCTrL3CB7_bpuEnwgEH3-tJoF7mJBmqNKqfgIA7Gx/exec", {


        method: "POST",


        body: JSON.stringify({


            name: name,


            drinks: drinks.join(", ")


        })



    })



    .then(() => {


        alert("Спасибо! Ваш ответ сохранен 🤍");


        form.reset();


    })



    .catch(() => {


        alert("Что-то пошло не так. Попробуйте еще раз.");


    });



});


}
