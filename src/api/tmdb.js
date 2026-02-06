export const tmdbApiKey = "0f3617a3fe01f36867e288bb509bfa0e"
export const tmdbRootUrl = "https://api.themoviedb.org/3"

export function makeTmdbUrl(pathText, queryList) {
  let extraQueryText = ""
  if (queryList && queryList.length > 0) {
    extraQueryText = "&" + queryList.join("&")
  }
  return `${tmdbRootUrl}${pathText}?api_key=${tmdbApiKey}${extraQueryText}`
}

export function posterUrl(posterPath) {
  if (!posterPath) return ""
  return `https://image.tmdb.org/t/p/w200${posterPath}`
}
