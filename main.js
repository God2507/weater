let card = document.querySelector('.card')
let form = document.querySelector('form')
let cityName = document.querySelector('.cityName')
let temperature = document.querySelector('.temperature')
let img = document.querySelector('.img')

form.addEventListener('submit', (e) => {
    e.preventDefault()

    const city = form[0].value.trim()

    if (!city) return

    const url = `https://weatherapi-com.p.rapidapi.com/current.json?q=${city}`

    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '63bfb405b5mshc9bcb4f43655ebfp1051dejsnff4cf958a9e4',
            'x-rapidapi-host': 'weatherapi-com.p.rapidapi.com'
        }
    }

    fetch(url, options)
        .then(res => res.json())
        .then(data => {
            console.log(data)

            cityName.textContent = data.location.name
            temperature.textContent = data.current.temp_c + '°C'
            img.src = "https:" + data.current.condition.icon
        })
        .catch(err => {
            console.log("Ошибка:", err)
        })
})




let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {

  e.preventDefault();
  deferredPrompt = e;

  document.getElementById('installBtn').classList.remove('hidden');
});

document.getElementById('installBtn').addEventListener('click', async () => {
  if (!deferredPrompt) return;

 
  deferredPrompt.prompt();

  const { outcome } = await deferredPrompt.userChoice;
  console.log(Пользователь ${(outcome === 'accepted') ? 'установил' : 'отказался'});


  deferredPrompt = null;
  document.getElementById('installBtn').classList.add('hidden');
});



if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('Service Worker зарегистрирован', reg))
      .catch(err => console.log('Ошибка регистрации SW:', err));
  });
}