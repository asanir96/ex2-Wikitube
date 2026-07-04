'use strict'

const API_KEY = 'AIzaSyDWGkvh-yZPK2RpyKxk856okHYZU2M3rBk'
const STORAGE_KEY = 'YT_videos'
var gCache = loadFromStorage(STORAGE_KEY) || {}

function getVideos(searchTerm) {
    if (gCache[searchTerm]){
        console.log('Retreiving from cache')
        return Promise.resolve(gCache[searchTerm])
    }
    
    console.log('Retreiving from network')
    const youtubeURL = `
    https://www.googleapis.com/youtube/v3/search?part=snippet&videoEmbeddable=true&type=video&key=${API_KEY}&q=${searchTerm}`

    return axios.get(youtubeURL)
        .then(res => {
            gCache[searchTerm] = res.data.items
            saveToStorage(STORAGE_KEY,gCache)
            return res.data.items
        } )
        .catch(err => {
            console.log(err)
            throw 'Oops, something went wrong!'
        })
}

function _cacheSearch(searchTerm){
    gCache
}