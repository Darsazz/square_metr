import * as view from './listingView.js'

// файл, который будет отвечать за отображение результатов на странице
export default function(state) {
    console.log('listingController start!')

    // рендер контейнера для карточек
    view.render()

    // рендер карточек
    state.results.forEach(function (item) {
        view.renderCard(item, state.favourites.isFav(item.id)) // рендер карточки для каждого элемента в результатах фильтра
    });
    // запускаем прослушку клика на иконки "Добавить в избранное"
    addToFavListener()

    // прослушка события для рендера листинга после отправки формы фильтра
    state.emitter.subscribe('event:render-listing', () => {
        // очищаем контейнер для карточек
        view.clearListingContainer()


        // отрендериваем карточки
        state.results.forEach(function (item) {
            view.renderCard(item, state.favourites.isFav(item.id)) // рендер карточки для каждого элемента в результатах фильтра
        });
        // запускаем прослушку клика на иконки "Добавить в избранное"
        addToFavListener()
    })

//функция для работы иконок "Добавить в избранное"
    function addToFavListener() {
        Array.from(document.getElementsByClassName('card__like')).forEach((item) => {
            item.addEventListener('click', (e)=> {
                e.preventDefault()
                // находим id объекта по которому кликнули
                const currentId = e.target.closest('.card').dataset.id
                console.log(currentId)
                //добавляем/удаляем объект из избранного
                state.favourites.toggleFav(currentId)
                //включаем/выключаем иконку с избранным
                view.toggleFavouriteIcon(e.target.closest('.card__like'), state.favourites.isFav(currentId))
            })
        })
    }


}