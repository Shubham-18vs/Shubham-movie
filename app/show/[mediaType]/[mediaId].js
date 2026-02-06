import { View, Text, Image, ScrollView } from "react-native"
import { useLocalSearchParams } from "expo-router"
import { useEffect, useState } from "react"
import { makeTmdbUrl, posterUrl } from "../../../src/api/tmdb"

export default function ShowPage() {
  let params = useLocalSearchParams()
  let mediaType = params.mediaType
  let mediaId = params.mediaId

  let [details, setDetails] = useState(null)
  let [loadingText, setLoadingText] = useState("Loading details...")

  useEffect(() => {
    let url = makeTmdbUrl(`/${mediaType}/${mediaId}`, [])

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        setDetails(data)
        setLoadingText("")
      })
      .catch(() => {
        setLoadingText("Error loading details")
      })
  }, [])

  if (!details) {
    return (
      <View style={{ flex: 1, padding: 16 }}>
        <Text>{loadingText}</Text>
      </View>
    )
  }

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 12 }}>
        {details.title}
      </Text>

      {details.poster_path ? (
        <Image
          source={{ uri: posterUrl(details.poster_path) }}
          style={{ width: "100%", height: 300, marginBottom: 12 }}
          resizeMode="contain"
        />
      ) : null}

      <Text style={{ marginBottom: 12 }}>
        {details.overview}
      </Text>

      <Text>
        Popularity: {details.popularity} | Release Date: {details.release_date}
      </Text>
    </ScrollView>
  )
}
