import { View, Text, Image, Pressable } from "react-native"
import { posterUrl } from "../api/tmdb"

export default function MediaCard(props) {
  let posterPath = props.posterPath
  let titleText = props.titleText
  let popularityNumber = props.popularityNumber
  let dateText = props.dateText
  let onMoreDetails = props.onMoreDetails

  let imageLink = posterUrl(posterPath)

  return (
    <View style={{ flexDirection: "row", padding: 12, borderBottomWidth: 1, borderColor: "#e6e6e6" }}>
      <View style={{ width: 90, height: 90, backgroundColor: "#f2f2f2" }}>
        {imageLink ? <Image source={{ uri: imageLink }} style={{ width: 90, height: 90 }} resizeMode="cover" /> : null}
      </View>

      <View style={{ flex: 1, paddingLeft: 12 }}>
        <Text style={{ fontSize: 16, fontWeight: "700" }}>{titleText}</Text>
        <Text style={{ marginTop: 6 }}>Popularity: {popularityNumber}</Text>
        <Text style={{ marginTop: 2 }}>Release Date: {dateText || ""}</Text>

        <Pressable onPress={onMoreDetails} style={{ marginTop: 10, backgroundColor: "#18a9c6", paddingVertical: 10, alignItems: "center", borderRadius: 2 }}>
          <Text style={{ color: "white", fontWeight: "700" }}>More Details</Text>
        </Pressable>
      </View>
    </View>
  )
}
