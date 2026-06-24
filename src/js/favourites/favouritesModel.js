export default class Favourites {
    constructor() {
        this.favs = [];
        // работа с LocalStorage - получение элемента из LC
        this.readStorage()
    }
    // добавляем в массив избранного новый id объекта
    addFav(id) {
        this.favs.push(id) 
        // сохраняем массив избранного в LocalStorage
        this.saveData()
    }
    // удаляем id объекта из массива избранного
    removeFav(id) {
        const index = this.favs.indexOf(id)
        // если элемент найден, удаляем его из массива
        if (index > -1) {
            this.favs.splice(index, 1)
        }
        // сохраняем массив избранного в LocalStorage
        this.saveData()
    }
    // проверка, есть ли объект в избранном
    isFav(id) {
        return this.favs.indexOf(id) !== -1 ? true : false
    }
    // toggleFav - если объекта нет в избранном, то добавить, если есть - удалить
    toggleFav(id) {
        this.isFav(id) ? this.removeFav(id) : this.addFav(id)
    }   

    saveData() {
        localStorage.setItem('favs', JSON.stringify(this.favs))
    }

    readStorage() {
        const storage = JSON.parse(localStorage.getItem('favs'))
        if (storage) this.favs = storage
        
    }
}