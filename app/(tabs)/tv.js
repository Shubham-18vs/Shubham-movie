import { View, Text, FlatList } from "react-native"
import { Picker } from "@react-native-picker/picker"
import { useEffect, useState } from "react"
import { makeTmdbUrl } from "../../src/api/tmdb"
import MediaCard from "../../src/components/MediaCard"
import { useRouter } from "expo-router"

export default function TvScreen() {
  const router = useRouter()

  const [tvType, setTvType] = useState("popular")
  const [tvList, setTvList] = useState([])

  useEffect(() => {
    loadTvShows()
  }, [tvType])

  async function loadTvShows() {
    let url = makeTmdbUrl(`/tv/${tvType}`)
    let response = await fetch(url)
    let data = await response.json()
    setTvList(data.results || [])
  }

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: "700", marginBottom: 12 }}>
        TV Shows
      </Text>

      <View
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 6,
          marginBottom: 16,
        }}
      >
        <Picker
          selectedValue={tvType}
          onValueChange={(value) => setTvType(value)}
        >
          <Picker.Item label="popular" value="popular" />
          <Picker.Item label="airing_today" value="airing_today" />
          <Picker.Item label="on_the_air" value="on_the_air" />
          <Picker.Item label="top_rated" value="top_rated" />
        </Picker>
      </View>

      <FlatList
        data={tvList}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <MediaCard
            posterPath={item.poster_path}
            titleText={item.name}
            popularityNumber={item.popularity}
            dateText={item.first_air_date}
            onMoreDetails={() =>
              router.push(`/show/tv/${item.id}`)
            }
          />
        )}
      />
    </View>
  )
}
