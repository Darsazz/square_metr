import * as view from './bidsView.js'
import Bids from './bidsModel.js'
export default async function (state) {
    // если объекта не существует, то создаем его 
    if (!state.bids) state.bids = new Bids()
    
    //получаем заявки с сервера
    await state.bids.getBids()

    view.renderBids(state.bids.bids) // запускаем рендер заявок
}