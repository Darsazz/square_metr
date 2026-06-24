
import homePage from './pages/homePage.js'
import singleItem from './pages/singleItemPage.js'
import favouritesPage from './pages/favouritesPage.js'
import bidsPage from './pages/bidsPage.js'
import errorPage from './pages/errorPage.js'
import EventImitter from './utils/EventImitter.js'
import Favourites from './favourites/favouritesModel.js'

const state = {
    results: [],
    emitter: new EventImitter(),
    favourites: new Favourites()
}



//тестирование. после - удалить
window.state = state


//routes
const routes = [
    { path: '/', component: homePage },
    { path : 'item', component: singleItem },
    { path : 'favourites', component: favouritesPage },
    { path : 'bids', component: bidsPage }
]

function findComponentByPath(path, routes) {
    return routes.find(function(route) {
        return route.path === path
    })
}

// должен понять какой компонент нужно отрисовать
function router() {
    // получаем путь из URL
    const pathArray = location.hash.split('/')

    // находим компонент, который соответствует этому пути
    let currentPath = pathArray[0] === '' ? '/' : pathArray[1]
    currentPath = currentPath === '' ? '/' : currentPath

    // сохрнаить route params 
    state.routeParams = pathArray[2] ? pathArray[2] : '' // сохраняем параметр маршрута, если он есть, например, id объекта для страницы singleItem
    // если такого пути нет, то отрисовываем страницу 404
    const { component = errorPage } = 
        findComponentByPath(currentPath, routes) || {}


    component(state)
}

window.addEventListener('hashchange', router)
window.addEventListener('load', router)
