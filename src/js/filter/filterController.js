import Filter from './filterModel'
import * as view from './filterView'

export default async function (state) {
    // view.render()
    
    // const filter = new Filter()
    // filter.getParams()


    //создаем фильтр, если его нет в состоянии
    if(!state.filter) state.filter = new Filter()

    // получаем параметры фильтра
    await state.filter.getParams() 


    //отрисовка фильтра
    view.render(state.filter.params)

    //делаем запрос на сервер
    await state.filter.getResults()
    state.results = state.filter.result // сохраняем после запроса на сервер 

    //обновляем счетчик на кнопке
    view.changeButtonText(state.filter.result.length)

    //прослушка событий формы
    const form = document.querySelector('#filter-form')
    
    // изменение формы (select, input)
    form.addEventListener('change', async function(e){
        e.preventDefault() //отменяем стандартное поведение формы (перезагрузку страницы)
        state.filter.quary = view.getInput()
        await state.filter.getResults() //получаем результаты фильтра
        state.results = state.filter.result //сохраняем результаты фильтра в состоянии, чтобы они были доступны для других компонентов
        view.changeButtonText(state.filter.result.length) //обновляем счетчик на кнопке
    })

    // сброс формы (сбросить фильтр)
    form.addEventListener('reset', async function(){ //функция для кнопки сброса фильтра
        state.filter.quary = ''
        await state.filter.getResults()
        state.results = state.filter.result //сохраняем результаты фильтра в состоянии, чтобы они были доступны для других компонентов
        view.changeButtonText(state.filter.result.length)
    })

    //отправка формы (показать объекты)
    form.addEventListener('submit', function(e){
        e.preventDefault() //отменяем стандартное поведение формы (перезагрузку страницы)
        state.emitter.emit('event:render-listing', {}) // после отправки формы, эмитируем событие для рендера листинга, передаем пустой объект, так как в данном случае нам не нужно передавать данные, но мы можем передать любые данные, которые нам нужны для рендера листинга
    })

}