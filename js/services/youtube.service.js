'use strict'

const API_KEY = 'AIzaSyDWGkvh-yZPK2RpyKxk856okHYZU2M3rBk'
const STORAGE_KEY = 'YT_videos'
var gVideoCache

function getVideos(searchTerm) {
    gVideoCache = loadFromStorage(STORAGE_KEY) || {}
    
    if (gVideoCache[searchTerm]) {
        console.log('Retreiving from cache')

        const structuredData = _structureVideoData(gVideoCache[searchTerm])
        return Promise.resolve(structuredData)
    }

    console.log('Retreiving from network')
    
    const youtubeURL = `
    https://www.googleapis.com/youtube/v3/search?part=snippet&videoEmbeddable=true&type=video&key=${API_KEY}&q=${searchTerm}`

    return axios.get(youtubeURL)
        .then(res => {
            console.log(res)
            const data = _filterResults(res)
            const structuredData = _structureVideoData(data)

            gVideoCache[searchTerm] = data
            saveToStorage(STORAGE_KEY, gVideoCache)

            return structuredData
        })
        .catch(err => {
            console.log(err)
            throw 'Oops, something went wrong!'
        })
}

function _filterResults(res) {
    return res.data.items.filter(video => video.id.kind === 'youtube#video')
}

function _structureVideoData(videos) {
    console.log(videos)
    const structuredVideos = videos.map(video => {
        return {
            id: video.id.videoId,
            thumbnail: video.snippet.thumbnails,
            title: video.snippet.title
        }
    })
    console.log(structuredVideos)
    return structuredVideos

}
