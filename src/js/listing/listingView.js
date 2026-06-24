
//файл, который будет отвечать за отображение результатов на странице
export function render () {
    const markup = `<div class="cards-wrapper">
                        <div class="container p-0 pt-5">
                            <div id ="listingContainer" class="row">
                                <!-- карточки будут рендериться сюда -->
                            </div>
                        </div>
                    </div>`

    document.querySelector("#app").insertAdjacentHTML('beforeend', markup)
}

export function renderCard(object, isFaved) {

    console.log(object) // проверяем, что объект приходит в функцию renderCard
    const listingContainer = document.querySelector('#listingContainer') // получаем контейнер для карточек
    const markup = `<article class="col-md-4">
                            <a href="#/item/${object.id}" class="card" data-id="${object.id}">
                                <div class="card__header">
                                    <div class="card__title">
                                        ЖК ${object.complex_name}
                                    </div>
                                    <div
                                        class="
                                        card__like
                                        ${isFaved ? 'card__like--active' : ''}
                                        "
                                     >
                                        <i class="fas fa-heart"></i>
                                    </div>
                                </div>
                                <div class="card__img">
                                    <img src="${object.image}" alt="План квартиры" />
                                </div>
                                <div class="card__desc">
                                    <div class="card__price">
                                        <div class="card__price-total">
                                            ${object.price_total} ₽
                                        </div>
                                        <div class="card__price-per-meter">
                                            ${object.price_sq_m} ₽/м2
                                        </div>
                                    </div>
                                    <div class="card__params params">
                                        <div class="params__item">
                                            <div class="params__definition">
                                                Комнат
                                            </div>
                                            <div class="params__value">${object.rooms}</div>
                                        </div>
                                        <div class="params__item">
                                            <div class="params__definition">
                                                Площадь
                                            </div>
                                            <div class="params__value">${object.square}</div>
                                        </div>
                                    </div>
                                    <!-- //card__params params -->
                                </div>
                                <div class="card__footer">
                                    <div class="card__art">${object.scu}</div>
                                    <div class="card__floor">Этаж ${object.floor} из ${object.floors_total}</div>
                                </div>
                            </a>
                        </article>
`   
    listingContainer.insertAdjacentHTML('beforeend', markup)
}

export function clearListingContainer() {
    const listingContainer = document.querySelector('#listingContainer')
    listingContainer.innerHTML = '' // очищаем контейнер для карточек
}

// функция для включения/выключения иконки с избранным
export function toggleFavouriteIcon(elementIcon, isFaved) {
    // если карточка в избранном, добавляем класс для активного состояния иконки
    if(isFaved) {
        elementIcon.classList.add('card__like--active')

    } else { //если нет - удаляем этот класс
        elementIcon.classList.remove('card__like--active')
    }
}