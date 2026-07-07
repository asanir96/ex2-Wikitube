'use strict'
var gCurrWindowSize = window.innerWidth
var gPrevWindowSize

function onInit() {
    addEventListeners()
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

function onSwitchData(data) {
    const elVideoResults = document.querySelector('.video-results')
    const elWikiResults = document.querySelector('.wiki-results')

    elVideoResults.classList.toggle('hidden')
    elWikiResults.classList.toggle('hidden')

    const elSwitchDataBtns = document.querySelectorAll('.switch-data-btn')
    elSwitchDataBtns.forEach(btn => btn.classList.toggle('non-selected'))
}

function addEventListeners() {
    window.addEventListener("resize", resizeVideoPlayer);

}


function resizeVideoPlayer(ev) {
    gPrevWindowSize = gCurrWindowSize
    gCurrWindowSize = window.innerWidth

    if ((gCurrWindowSize <= 550 && gPrevWindowSize >= 550) ||
        (gCurrWindowSize >= 550 && gPrevWindowSize <= 550)) {
        renderVideoPlayer(gCurrVideoUrl)
    }

    console.log(window.innerWidth)
}
