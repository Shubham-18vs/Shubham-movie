import { useRouter } from "expo-router"

import { View, Text, ScrollView } from "react-native"

import { useState, useEffect } from "react"
import { Picker } from "@react-native-picker/picker"
import { makeTmdbUrl } from "../../src/api/tmdb"
import MediaCard from "../../src/components/MediaCard"

export default function Movies() {
  let router = useRouter()
  let [movieType, setMovieType] = useState("popular")
  let [movieList, setMovieList] = useState([])
  let [loadingText, setLoadingText] = useState("Loading movies...")

  useEffect(() => {
    setLoadingText("Loading movies...")
    setMovieList([])

    let url = makeTmdbUrl(`/movie/${movieType}`, [])

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        if (data && data.results) {
          setMovieList(data.results)
          setLoadingText("")
        }
      })
      .catch(() => {
        setLoadingText("Error loading movies")
      })
  }, [movieType])

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 12 }}>
        Movies
      </Text>

      <View
        style={{
          borderWidth: 1,
          borderColor: "#cccccc",
          borderRadius: 4,
          marginBottom: 12
        }}
      >
        <Picker
          selectedValue={movieType}
          onValueChange={(value) => setMovieType(value)}
        >
          <Picker.Item label="popular" value="popular" />
          <Picker.Item label="now_playing" value="now_playing" />
          <Picker.Item label="top_rated" value="top_rated" />
          <Picker.Item label="upcoming" value="upcoming" />
        </Picker>
      </View>

      {loadingText ? (
        <Text>{loadingText}</Text>
      ) : (
        <ScrollView>
          {movieList.map((movie) => (
            <MediaCard
              key={movie.id}
              posterPath={movie.poster_path}
              titleText={movie.title}
              popularityNumber={movie.popularity}
              dateText={movie.release_date}
             onMoreDetails={() =>
  router.push(`/show/movie/${movie.id}`)
}

            />
          ))}
        </ScrollView>
      )}
    </View>
  )
}
