'use strict'

function onInit() {
    const elSearchForm = document.querySelector('.search-form')
    onSearch(elSearchForm)
}

function onSearch(elSearchForm, ev = null) {
    if (ev && ev.type === 'submit') ev.preventDefault()

    const elSearchBar = elSearchForm.querySelector('.search-bar')

    console.log(elSearchBar.value)
    searchVideos(elSearchBar.value)
    searchWikis(elSearchBar.value)

}