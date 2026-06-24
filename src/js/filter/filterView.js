import 'url-search-params-polyfill'

// элементы, с которыми будем работать
const elements = {
    filterSelect: document.getElementsByClassName('filter__dropdown'),
    filterRooms: document.getElementsByClassName('rooms__checkbox'),
    filterFields: document.getElementsByClassName('range__input'),
    filterSubmit: document.getElementsByClassName('filter__show'),
}


export function render(params) {
        /*
        complexNames: Array(4)
            0: "Генеральский"
            1: "Квантум"
            2: "Лесной"
            3:"Речной"
        */

    let complexNames = ''
    params.complexNames.forEach(name => {
        complexNames += `<option value="${name}">ЖК ${name}</option>`
    })

    let rooms = ''
    params.roomValues.forEach((value) => {
        rooms += `<input
                    name="rooms"
                    type="checkbox"
                    id="rooms_${value}"
                    class="rooms__checkbox"
                    value="${value}"
                /><label for="rooms_${value}" class="rooms__btn">${value}</label>`
    })


/*
    <input
        name="rooms"
        type="checkbox"
        id="rooms_1"
        class="rooms__checkbox"
        value="1"
    /><label for="rooms_1" class="rooms__btn">1</label>
*/


    // <option value="Генеральский">ЖК Генеральский</option>
    // <option value="Речной">ЖК Речной</option>
    // <option value="Лесной">ЖК Лесной</option>
    // <option value="Квантум">ЖК Квантум</option>

    const markup = `<form id = "filter-form" method="GET" class="container p-0">
                <div class="heading-1">Выбор квартир:</div>
                <div class="filter">
                    <div class="filter__col">
                        <div class="filter__label">Выбор проекта:</div>
                        <select name="complex" id="" class="filter__dropdown">
                            <option value="all">Все проекты</option>
                            ${complexNames}
                        </select>
                    </div>
                    <div class="filter__col rooms">
                        <div class="filter__label">Комнат:</div>
                        <div class="rooms__wrapper">
                            ${rooms}
                        </div>
                    </div>
                    <div class="filter__col">
                        <div class="filter__label">Площадь:</div>
                        <div class="range__wrapper">
                            <label class="range">
                                <div for="" class="range__label">от</div>
                                <input
                                    name="sqmin"
                                    min="0"
                                    type="number"
                                    class="range__input"
                                    placeholder="${params.squareMin}"
                                    value="${params.squareMin}"
                                />
                                <div class="range__value">м2</div>
                            </label>
                            <label class="range">
                                <div for="" class="range__label">до</div>
                                <input
                                    name="sqmax"
                                    min="0"
                                    type="number"
                                    class="range__input"
                                    placeholder="${params.squareMax}"
                                    value="${params.squareMax}"
                                />
                                <div class="range__value">м2</div>
                            </label>
                        </div>
                    </div>
                    <div class="filter__col">
                        <div class="filter__label">Стоимость:</div>
                        <div class="range__wrapper">
                            <div class="range">
                                <label for="" class="range__label">от</label>
                                <input
                                    type="number"
                                    name="pricemin"
                                    min="0"
                                    class="range__input range__input--price"
                                    placeholder="${params.priceMin}"
                                    value="${params.priceMin}"
                                />
                                <div class="range__value">₽</div>
                            </div>
                            <div class="range">
                                <label for="" class="range__label">до</label>
                                <input
                                    type="number"
                                    name="pricemax"
                                    min="0"
                                    class="range__input range__input--price"
                                    placeholder="${params.priceMax}"
                                    value="${params.priceMax}"
                                />
                                <div class="range__value">₽</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="filter__buttons">
                    <button class="filter__show">Показать объекты</button>
                    <button type = "reset" class="filter__reset">Сбросить фильтр</button>
                </div>
            </form>`

    document.querySelector('#app').insertAdjacentHTML('afterbegin', markup);
}


export function changeButtonText(number) {
    const btn = elements.filterSubmit[0] 

    let message
    // в зависимости от количества найденных объектов, меняем текст на кнопке
    if ( number > 0 ) {
        message = `Показать ${number} объектов`
    } else {
        message = 'Объекты не найдены. Измените параметры фильтра.'
    }

    btn.innerText = message

    // disable btn on empty results
    btn.disabled = number === 0 ? true : false // если объектов нет, то кнопка будет неактивной, иначе - активной

}


export function getInput() {
    const searchParams = new URLSearchParams()
    console.log(elements.filterSelect[0])

    // 1. значение с селекта (select)
    if ( elements.filterSelect.value !== 'all') {
        searchParams.append(
            elements.filterSelect[0].name, // name - это атрибут, который мы указали в разметке для селекта
            elements.filterSelect[0].value // value - это выбранное значение в селекте
        )
    }

    //2. параметры комнат - checkbox
    const roomsValues = []
    Array.from(elements.filterRooms).forEach((checkbox) => { // получаем массив чекбоксов и проходим по каждому
        if ( checkbox.value !== '' && checkbox.checked ) { // если чекбокс отмечен и его value не пустой, то добавляем его значение в массив
            roomsValues.push(checkbox.value) // roomsValues - это массив, который будет содержать все выбранные значения комнат
        }
        
    })
    const roomsValuesString = roomsValues.join(',') // превращаем массив в строку, разделяя значения запятой
    if ( roomsValuesString !== '' ) {
        searchParams.append('rooms', roomsValuesString) // добавляем параметр rooms в строку запроса, если он не пустой
    }

    //3. значение площадь и цена - input
    Array.from(elements.filterFields).forEach((input) => {
        if (input.value !== '') { // если значение в инпуте не пустое, то добавляем его в строку запроса
            searchParams.append(input.name, input.value) // name - это атрибут, который мы указали в разметке для инпута, value - это значение, которое пользователь ввел в инпут
        }
    })

    const queryString = searchParams.toString()
    if ( queryString ) {
        return '?' + queryString
    } else {
        return ''
    }


}
