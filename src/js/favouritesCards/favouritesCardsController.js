import FavouritesCards from "./favouritesCardsModel.js";
import * as view from "./favouritesCardsView.js";

export default async function(state) {
    // получить список объектов, которые находятся в избранном
    const favsList = state.favourites.favs

    //получение данныъ с сервера
    const favouriteCards = new FavouritesCards(favsList);
    await favouriteCards.getFavs()

    // отображаем контейнер и карточки на странице
    view.renderPage(favouriteCards.cards)

    // запускаем прослушку клика на иконки "Добавить в избранное"
    addToFavListener()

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