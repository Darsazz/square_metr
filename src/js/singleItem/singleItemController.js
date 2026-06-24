import SingleItem from './singleItemModel.js'
import * as view from './singleItemView.js'

export default async function (state) {
    // создаем новый экземпляр модели с id из routeParams   
    state.singleItem = new SingleItem(state.routeParams)
    // получаем данные для этого объекта
    await state.singleItem.getItem() 

    // отрисовка разметки для отдельного объекта
    view.render(state.singleItem.result, state.favourites.isFav(state.singleItem.id))


    //=========== запустить прослушку событий ===========


    //открытие модального окна (кнопка забронировать)
    document.querySelector('.button-order').addEventListener('click', () => {
        view.showModal()
    })

    //закрытие модального окна (кнопка закрыть)
    document.querySelector('.modal__close').addEventListener('click', () => {
        view.hideModal()
    })

    //закрытие модального окна (кнопка по фону)
    document.querySelector('.modal-wrapper').addEventListener('click', (e) => {
        if (e.target.closest('.modal')) {
            return null
        } else {    
            view.hideModal()
        }
    })


    //отправка формы
    document.querySelector('.modal__form').addEventListener('submit', async function (e) {
        e.preventDefault() // отменяем стандартное поведение формы
        const formData = view.getInput() // получаем данные из формы
        await state.singleItem.submitForm(formData) // отправляем данные на сервер


        const response = state.singleItem.response // получаем ответ от сервера

        if (response.message === 'Bid Created') {
            alert('Ваша заявка успешно отправлена!')
            view.hideModal() // закрываем модальное окно после успешной отправки
            view.clearInput() // очищаем поля формы
        } else if (response.message === 'Bid Not Created') {
            response.errors.forEach((item) => {
                alert(item)
            });
        }   
    })



    //клик по кнопке добавления в избранное
    document.querySelector('#addToFavouriteBtn').addEventListener('click', () => {
        state.favourites.toggleFav(state.singleItem.id) // добавляем объект в избранное
        
        // меняем состояние кнопки в зависимости от того, есть ли объект в избранном
        view.toggleFavouriteButton(state.favourites.isFav(state.singleItem.id)) 
    })
}
