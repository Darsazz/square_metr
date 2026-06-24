import favouritesCardsController from './../favouritesCards/favouritesCardsController.js'

export default function () {
    document.querySelector('#app').innerHTML = ''
    favouritesCardsController(state)
}