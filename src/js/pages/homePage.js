import filter from './../filter/filterController'
import listing from './../listing/listingController'
export default async function (state) {
    // очистка страницы от предыдущего контента
    document.querySelector('#app').innerHTML = ''
    await filter(state)
    listing(state)
}