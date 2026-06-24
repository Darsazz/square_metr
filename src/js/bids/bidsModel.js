export default class Bids {
    constructor() {

    }

    async getBids() {
        try {
            const quaryString = `https://jsproject.webcademy.ru/bids`
            const result = await fetch(quaryString)
            const data= await result.json()
            this.bids = await data
        } catch(error) {
            alert('Ошибка при получении данных о заявках')
        }
        
    }
}