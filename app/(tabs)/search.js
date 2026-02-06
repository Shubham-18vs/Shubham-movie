import { View, Text, TextInput, Pressable, FlatList } from "react-native"
import { Picker } from "@react-native-picker/picker"
import { useState } from "react"
import { makeTmdbUrl } from "../../src/api/tmdb"
import MediaCard from "../../src/components/MediaCard"
import { useRouter } from "expo-router"

export default function SearchScreen() {
  const router = useRouter()

  const [searchText, setSearchText] = useState("")
  const [searchType, setSearchType] = useState("movie")
  const [results, setResults] = useState([])
  const [errorText, setErrorText] = useState("")

  async function handleSearch() {
    if (searchText.trim() === "") {
      setErrorText("Movie/TV show name is required")
      setResults([])
      return
    }

    setErrorText("")

    let url = makeTmdbUrl(`/search/${searchType}`, [
      `query=${encodeURIComponent(searchText)}`,
    ])

    try {
      let response = await fetch(url)
      let data = await response.json()
      setResults(data.results || [])
    } catch (error) {
      setResults([])
    }
  }

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 12 }}>
        Search Movie / TV Show Name *
      </Text>

      <TextInput
        value={searchText}
        onChangeText={setSearchText}
        placeholder="i.e. James Bond, CSI"
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          borderRadius: 4,
          marginBottom: 12,
        }}
      />

      <Text style={{ fontWeight: "600", marginBottom: 6 }}>
        Choose Search Type *
      </Text>

      <View
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 4,
          marginBottom: 12,
        }}
      >
        <Picker
          selectedValue={searchType}
          onValueChange={(value) => setSearchType(value)}
        >
          <Picker.Item label="movie" value="movie" />
          <Picker.Item label="tv" value="tv" />
          <Picker.Item label="multi" value="multi" />
        </Picker>
      </View>

      <Pressable
        onPress={handleSearch}
        style={{
          backgroundColor: "#18a9c6",
          paddingVertical: 12,
          alignItems: "center",
          borderRadius: 4,
        }}
      >
        <Text style={{ color: "white", fontWeight: "700" }}>
          Search
        </Text>
      </Pressable>

      {errorText !== "" && (
        <Text style={{ color: "red", marginTop: 10 }}>
          {errorText}
        </Text>
      )}

      {searchText === "" && (
        <Text
          style={{
            marginTop: 40,
            textAlign: "center",
            fontSize: 18,
            color: "#555",
          }}
        >
          Please initiate a search
        </Text>
      )}

      <FlatList
        data={results}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <MediaCard
            posterPath={item.poster_path}
            titleText={item.title || item.name}
            popularityNumber={item.popularity}
            dateText={item.release_date || item.first_air_date}
            onMoreDetails={() =>
              router.push(`/show/${item.media_type || searchType}/${item.id}`)
            }
          />
        )}
      />
    </View>
  )
}
