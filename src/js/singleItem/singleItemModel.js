export default class SingleItem {
    constructor(id) {
        this.id = id
    }

    async getItem() {
        try {
            const quaryString = `https://jsproject.webcademy.ru/items/${this.id}`
            const response = await fetch(quaryString)
            const data = await response.json()
            this.result = await data
        } catch (error) {
            alert(error)
        }

    }
    
    async submitForm(formData) {
        const quaryString = `https://jsproject.webcademy.ru/bidnew`
        const response = await fetch(quaryString, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json; charset=utf-8'
            },
            body: JSON.stringify(formData)
        })

        const data = await response.json()
        this.response = await data
    
    }
}