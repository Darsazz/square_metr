export default class Filter {
    constructor() {
        this.quary = ''
    }
    async getParams() {
        try {
            const queryString = 'https://jsproject.webcademy.ru/itemsinfo'
            const response = await fetch(queryString)
            const data = await response.json()
            this.params = data
        } catch (error) {
            alert(error)
        }
    }



    async getResults() {
        try {
            const queryString = `https://jsproject.webcademy.ru/items${this.quary}` 
            const responce = await fetch(queryString)
            const data = await responce.json()
            this.result = await data 
        } catch (error) {
            alert(error)
        }
    }
}